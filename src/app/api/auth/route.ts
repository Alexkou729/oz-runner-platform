import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { hashPassword, verifyPassword, generateToken } from '@/lib/auth'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { action, phone, password, name, role, email } = body

    if (action === 'register') {
      const existing = await prisma.user.findUnique({ where: { phone } })
      if (existing) {
        return NextResponse.json({ error: '手机号已注册' }, { status: 400 })
      }
      const hashed = await hashPassword(password)
      const user = await prisma.user.create({
        data: {
          phone,
          password: hashed,
          name: name || phone,
          role: role || 'customer',
          email,
          runnerStatus: role === 'runner' ? 'pending' : null,
        },
      })
      const token = generateToken(user.id, user.role)
      return NextResponse.json({
        token,
        user: {
          id: user.id,
          phone: user.phone,
          name: user.name,
          role: user.role,
        },
      })
    }

    if (action === 'login') {
      const user = await prisma.user.findUnique({ where: { phone } })
      if (!user) {
        return NextResponse.json({ error: '手机号未注册' }, { status: 400 })
      }
      const valid = await verifyPassword(password, user.password)
      if (!valid) {
        return NextResponse.json({ error: '密码错误' }, { status: 400 })
      }
      const token = generateToken(user.id, user.role)
      return NextResponse.json({
        token,
        user: {
          id: user.id,
          phone: user.phone,
          name: user.name,
          role: user.role,
          runnerStatus: user.runnerStatus,
          runnerBalance: user.runnerBalance,
        },
      })
    }

    return NextResponse.json({ error: '未知操作' }, { status: 400 })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}
