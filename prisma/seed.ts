import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function seed() {
  const hashed = await bcrypt.hash('admin123', 10)
  
  const users = [
    { phone: 'admin', password: hashed, name: '管理员', role: 'admin' },
    { phone: '13800138001', password: hashed, name: '张三', role: 'customer' },
    { phone: '13800138002', password: hashed, name: '李四', role: 'customer' },
    { phone: '13800138003', password: hashed, name: '王五', role: 'runner', runnerStatus: 'active', runnerRating: 4.8, runnerBalance: 128.5, totalDeliveries: 23 },
    { phone: '13800138004', password: hashed, name: '赵六', role: 'runner', runnerStatus: 'pending', runnerBalance: 0, totalDeliveries: 0 },
  ]
  
  for (const userData of users) {
    try {
      await prisma.user.create({ data: userData })
    } catch (e: any) {
      if (e.code !== 'P2002') throw e
    }
  }
  
  console.log('Seed data created')
}

seed().catch(console.error).finally(() => prisma.$disconnect())
