import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAuthUser } from '@/lib/auth'

export async function GET(req: NextRequest) {
  try {
    const user = getAuthUser(req)
    if (!user || (user.role !== 'runner' && user.role !== 'admin')) {
      return NextResponse.json({ error: '无权访问' }, { status: 403 })
    }

    const { searchParams } = new URL(req.url)
    const status = searchParams.get('status') || 'active'

    const runners = await prisma.user.findMany({
      where: { role: 'runner', ...(status === 'active' ? { runnerStatus: 'active' } : {}) },
      select: {
        id: true, name: true, phone: true, email: true, avatar: true,
        runnerStatus: true, runnerRating: true, runnerBalance: true, totalDeliveries: true,
        createdAt: true,
      },
      orderBy: { runnerRating: 'desc' },
    })

    return NextResponse.json({ runners })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
