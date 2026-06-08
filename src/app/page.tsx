import Link from 'next/link'
import { Package, Bike, Settings, ArrowRight, Sparkles } from 'lucide-react'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0a0a1a]">
      {/* Header */}
      <header className="glass-header fixed top-0 left-0 right-0 z-50">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-bold tracking-wide">
            <span className="text-[#818cf8]">Oz</span><span className="text-[#a5b4fc]">Runner</span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm text-[#9ca3af]">
            <a href="#features" className="hover:text-[#e8e8f0] transition">功能</a>
            <a href="#platform" className="hover:text-[#e8e8f0] transition">平台</a>
            <a href="#contact" className="hover:text-[#e8e8f0] transition">联系</a>
          </nav>
          <div className="btn-gradient px-5 py-2 rounded-lg text-sm font-semibold">立即体验</div>
        </div>
      </header>

      {/* Hero */}
      <section className="hero-glow pt-32 pb-20 px-6 text-center">
        <div className="badge mb-6">
          <Sparkles size={12} className="inline mr-1" /> 澳洲即时跑腿服务平台
        </div>
        <h1 className="text-4xl md:text-6xl font-extrabold mb-5 leading-tight gradient-text">
          OzRunner 跑腿平台
        </h1>
        <p className="text-lg text-[#9ca3af] max-w-xl mx-auto mb-10 leading-relaxed">
          用户一键下单、跑手实时接单、管理后台数据可视化。三端完整系统，即刻部署上线。
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <div className="btn-gradient px-7 py-3 rounded-lg text-base font-semibold">免费试用</div>
          <div className="btn-secondary px-7 py-3 rounded-lg text-base font-semibold">了解方案</div>
        </div>

        {/* Stats */}
        <div className="flex justify-center gap-16 mt-16 pt-8 border-t border-white/5 max-w-2xl mx-auto">
          <div className="text-center">
            <div className="text-3xl font-extrabold text-[#818cf8]">3</div>
            <div className="text-xs text-[#6b7280] mt-1">完整端</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-extrabold text-[#818cf8]">5+</div>
            <div className="text-xs text-[#6b7280] mt-1">订单类型</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-extrabold text-[#818cf8]">100%</div>
            <div className="text-xs text-[#6b7280] mt-1">源码交付</div>
          </div>
        </div>
      </section>

      {/* Platform Cards */}
      <section id="platform" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <div className="section-tag mb-3">PLATFORM</div>
          <h2 className="text-3xl font-bold mb-3">三端完整系统</h2>
          <p className="text-[#6b7280] text-base">用户端 · 跑手端 · 管理后台，一站搞定</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Link href="/client">
            <div className="dark-card p-7 cursor-pointer group">
              <div className="w-12 h-12 rounded-xl bg-[rgba(99,102,241,0.15)] flex items-center justify-center text-[#a5b4fc] mb-5">
                <Package size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">用户端</h3>
              <p className="text-sm text-[#6b7280] leading-relaxed mb-5">
                访客模式直接下单，无需登录。支持帮我买、帮我送、帮我取、帮我排四种订单类型。
              </p>
              <div className="flex items-center gap-2 text-[#818cf8] text-sm font-medium">
                立即体验 <ArrowRight size={14} className="group-hover:translate-x-1 transition" />
              </div>
            </div>
          </Link>

          <Link href="/runner">
            <div className="dark-card p-7 cursor-pointer group">
              <div className="w-12 h-12 rounded-xl bg-[rgba(99,102,241,0.15)] flex items-center justify-center text-[#a5b4fc] mb-5">
                <Bike size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">跑手端</h3>
              <p className="text-sm text-[#6b7280] leading-relaxed mb-5">
                接单大厅实时抢单，配送状态全流程追踪。注册跑手即可开始接单赚钱。
              </p>
              <div className="flex items-center gap-2 text-[#818cf8] text-sm font-medium">
                成为跑手 <ArrowRight size={14} className="group-hover:translate-x-1 transition" />
              </div>
            </div>
          </Link>

          <Link href="/admin">
            <div className="dark-card p-7 cursor-pointer group">
              <div className="w-12 h-12 rounded-xl bg-[rgba(99,102,241,0.15)] flex items-center justify-center text-[#a5b4fc] mb-5">
                <Settings size={24} />
              </div>
              <h3 className="text-xl font-bold mb-2">管理后台</h3>
              <p className="text-sm text-[#6b7280] leading-relaxed mb-5">
                仪表盘数据可视化，订单/用户/跑手管理一站式。PC端大屏适配。
              </p>
              <div className="flex items-center gap-2 text-[#818cf8] text-sm font-medium">
                进入后台 <ArrowRight size={14} className="group-hover:translate-x-1 transition" />
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <div className="section-tag mb-3">FEATURES</div>
          <h2 className="text-3xl font-bold mb-3">核心能力</h2>
          <p className="text-[#6b7280] text-base">技术栈 Next.js 14 + Prisma + SQLite</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { icon: "⚡", title: "即时下单", desc: "4 种订单类型，一键发布" },
            { icon: "📱", title: "移动优先", desc: "完美适配手机端体验" },
            { icon: "🔐", title: "JWT 认证", desc: "安全的跑手/管理登录" },
            { icon: "📊", title: "数据看板", desc: "实时统计与可视化" },
            { icon: "🎨", title: "深色主题", desc: "现代科技感 UI 设计" },
            { icon: "🚀", title: "一键部署", desc: "源码出售，即刻上线" },
            { icon: "💰", title: "收益追踪", desc: "跑手余额与评分系统" },
            { icon: "🔄", title: "状态流转", desc: "订单全生命周期管理" },
          ].map(f => (
            <div key={f.title} className="dark-card p-6">
              <div className="text-2xl mb-3">{f.icon}</div>
              <div className="font-semibold mb-1">{f.title}</div>
              <div className="text-xs text-[#6b7280]">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center border-t border-[rgba(99,102,241,0.15)]" style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.08), rgba(139,92,246,0.08))' }}>
        <h2 className="text-3xl font-bold mb-3">准备好上线了吗？</h2>
        <p className="text-[#9ca3af] mb-8 max-w-md mx-auto">完整源码出售，含三端前端 + 后端 API + 数据库。可自定义品牌后直接部署。</p>
        <div className="flex gap-4 justify-center">
          <div className="btn-gradient px-7 py-3 rounded-lg text-base font-semibold">联系购买</div>
          <div className="btn-secondary px-7 py-3 rounded-lg text-base font-semibold">查看演示</div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10 text-center text-sm text-[#4b5563]">
        <p>© 2026 OzRunner Australia · 源码出售平台</p>
      </footer>
    </div>
  )
}
