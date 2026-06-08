import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getAuthUser } from '@/lib/auth'

export async function GET(req: NextRequest) {
  try {
    const user = getAuthUser(req)
    if (!user) return NextResponse.json({ error: '未登录' }, { status: 401 })

    const { searchParams } = new URL(req.url)
    const type = searchParams.get('type') || 'all'
    const status = searchParams.get('status')
    const mine = searchParams.get('mine')

    const where: any = {}
    if (type !== 'all') where.type = type
    if (status) where.status = status
    if (mine === 'true') {
      if (user.role === 'customer') where.userId = user.userId
      else if (user.role === 'runner') where.runnerId = user.userId
    }

    const orders = await prisma.order.findMany({
      where,
      include: {
        items: true,
        user: { select: { name: true, phone: true } },
        runner: { select: { name: true, phone: true } },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json({ orders })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = getAuthUser(req)
    if (!user) return NextResponse.json({ error: '未登录' }, { status: 401 })
    if (user.role !== 'customer') return NextResponse.json({ error: '仅用户可下单' }, { status: 403 })

    const body = await req.json()
    const { type, title, description, fromAddress, toAddress, price, items, tip } = body

    const order = await prisma.order.create({
      data: {
        userId: user.userId,
        status: 'pending',
        type: type || 'deliver',
        title,
        description,
        fromAddress,
        toAddress,
        price: parseFloat(price) || 0,
        tip: parseFloat(tip) || 0,
        items: {
          create: items?.map((item: any) => ({
            name: item.name,
            quantity: parseInt(item.quantity) || 1,
            price: item.price ? parseFloat(item.price) : null,
            notes: item.notes,
          })) || [],
        },
      },
      include: { items: true, user: { select: { name: true, phone: true } } },
    })

    return NextResponse.json({ order })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}

export async function PUT(req: NextRequest) {
  try {
    const user = getAuthUser(req)
    if (!user) return NextResponse.json({ error: '未登录' }, { status: 401 })

    const body = await req.json()
    const { id, action, status, rating, review } = body

    const order = await prisma.order.findUnique({ where: { id } })
    if (!order) return NextResponse.json({ error: '订单不存在' }, { status: 404 })

    if (action === 'accept') {
      if (user.role !== 'runner') return NextResponse.json({ error: '仅跑手可接单' }, { status: 403 })
      if (order.status !== 'pending') return NextResponse.json({ error: '订单已被接' }, { status: 400 })
      const updated = await prisma.order.update({
        where: { id },
        data: { runnerId: user.userId, status: 'accepted', updatedAt: new Date() },
        include: { items: true, user: { select: { name: true, phone: true } }, runner: { select: { name: true, phone: true } } },
      })
      return NextResponse.json({ order: updated })
    }

    if (action === 'update_status') {
      if (order.runnerId !== user.userId && order.userId !== user.userId && user.role !== 'admin') {
        return NextResponse.json({ error: '无权操作' }, { status: 403 })
      }
      const data: any = { status, updatedAt: new Date() }
      if (status === 'delivered') data.completedAt = new Date()
      const updated = await prisma.order.update({
        where: { id },
        data,
        include: { items: true, user: { select: { name: true, phone: true } }, runner: { select: { name: true, phone: true } } },
      })
      return NextResponse.json({ order: updated })
    }

    if (action === 'rate') {
      if (order.userId !== user.userId) return NextResponse.json({ error: '无权评价' }, { status: 403 })
      const updated = await prisma.order.update({
        where: { id },
        data: { rating, review, updatedAt: new Date() },
        include: { items: true },
      })
      return NextResponse.json({ order: updated })
    }

    return NextResponse.json({ error: '未知操作' }, { status: 400 })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
