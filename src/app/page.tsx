import Link from 'next/link'
import { Package, Bike, Settings, ChevronRight } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12">
      <div className="w-20 h-20 rounded-2xl gradient-blue flex items-center justify-center mb-6 shadow-lg shadow-blue-500/20">
        <span className="text-4xl">🦘</span>
      </div>
      <h1 className="text-4xl font-bold mb-2">OzRunner</h1>
      <p className="text-apple-muted text-center mb-3 max-w-md">
        澳洲跑腿服务平台 — 三端完整系统
      </p>
      <p className="text-xs text-apple-muted mb-12">
        用户端 · 跑手端 · 管理后台
      </p>

      <div className="w-full max-w-sm space-y-4">
        <Link href="/client">
          <div className="w-full glass ios-card p-5 ios-btn active:scale-95 hover:shadow-xl transition-all cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl gradient-blue flex items-center justify-center text-white">
                <Package size={24} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg">用户端</h3>
                <p className="text-sm text-apple-muted">下单、查订单、评价服务</p>
              </div>
              <ChevronRight className="text-apple-blue" />
            </div>
          </div>
        </Link>

        <Link href="/runner">
          <div className="w-full glass ios-card p-5 ios-btn active:scale-95 hover:shadow-xl transition-all cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl gradient-green flex items-center justify-center text-white">
                <Bike size={24} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg">跑手端</h3>
                <p className="text-sm text-apple-muted">接单、配送、查看收益</p>
              </div>
              <ChevronRight className="text-apple-green" />
            </div>
          </div>
        </Link>

        <Link href="/admin">
          <div className="w-full glass ios-card p-5 ios-btn active:scale-95 hover:shadow-xl transition-all cursor-pointer">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl gradient-purple flex items-center justify-center text-white">
                <Settings size={24} />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg">管理后台</h3>
                <p className="text-sm text-apple-muted">订单管理、数据统计、用户运营</p>
              </div>
              <ChevronRight className="text-apple-purple" />
            </div>
          </div>
        </Link>
      </div>

      <p className="text-xs text-apple-muted mt-12">
        © 2026 OzRunner Australia · 技术栈: Next.js 14 + SQLite + Prisma
      </p>
    </div>
  )
}
