import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAuthUser } from '@/lib/auth'

export async function GET(req: NextRequest) {
  try {
    const user = getAuthUser(req)
    if (!user || user.role !== 'admin') {
      return NextResponse.json({ error: '仅管理员可访问' }, { status: 403 })
    }

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    const [
      totalOrders,
      todayOrders,
      totalUsers,
      totalRunners,
      activeRunners,
      pendingOrders,
      deliveredOrders,
      revenue,
    ] = await Promise.all([
      prisma.order.count(),
      prisma.order.count({ where: { createdAt: { gte: today } } }),
      prisma.user.count({ where: { role: 'customer' } }),
      prisma.user.count({ where: { role: 'runner' } }),
      prisma.user.count({ where: { role: 'runner', runnerStatus: 'active' } }),
      prisma.order.count({ where: { status: 'pending' } }),
      prisma.order.count({ where: { status: 'delivered' } }),
      prisma.order.aggregate({
        where: { status: 'delivered' },
        _sum: { price: true },
      }).then(r => r._sum.price || 0),
    ])

    const recentOrders = await prisma.order.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { name: true, phone: true } },
        runner: { select: { name: true } },
      },
    })

    return NextResponse.json({
      stats: {
        totalOrders, todayOrders, totalUsers, totalRunners,
        activeRunners, pendingOrders, revenue, deliveredOrders,
      },
      recentOrders,
    })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
