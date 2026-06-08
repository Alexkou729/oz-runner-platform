"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { LayoutDashboard, ShoppingBag, Users, Bike, LogOut, TrendingUp, Clock, CheckCircle, XCircle, ArrowRight, Shield } from "lucide-react";
import type { Order, DashboardStats } from "@/types";

const API = "/api";

export default function AdminPage() {
  const [token, setToken] = useState<string>("");
  const [page, setPage] = useState<"dashboard" | "orders" | "users" | "runners">("dashboard");
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const t = localStorage.getItem("admin_token");
    if (t) setToken(t);
  }, []);

  useEffect(() => {
    if (!token) return;
    if (page === "dashboard") {
      fetch(`${API}/admin/stats`, { headers: { Authorization: `Bearer ${token}` } })
        .then((r) => r.json())
        .then((d) => setStats(d.stats || null));
    }
    if (page === "orders" || page === "users") {
      setLoading(true);
      fetch(`${API}/orders`, { headers: { Authorization: `Bearer ${token}` } })
        .then((r) => r.json())
        .then((d) => { setOrders(d.orders || []); setLoading(false); })
        .catch(() => setLoading(false));
    }
  }, [token, page]);

  if (!token) return <LoginView onLogin={(t) => { setToken(t); localStorage.setItem("admin_token", t); }} />;

  return (
    <div className="min-h-screen bg-[#0a0a1a]">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-64 bg-[#0a0a1a] border-r border-white/5 z-50 hidden md:flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-lg" style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' }}>
            🦘
          </div>
          <div>
            <div className="font-bold">OzRunner</div>
            <div className="text-xs text-[#6b7280]">管理后台</div>
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          <NavItem icon={<LayoutDashboard size={18} />} label="仪表盘" active={page === "dashboard"} onClick={() => setPage("dashboard")} />
          <NavItem icon={<ShoppingBag size={18} />} label="订单管理" active={page === "orders"} onClick={() => setPage("orders")} />
          <NavItem icon={<Users size={18} />} label="用户管理" active={page === "users"} onClick={() => setPage("users")} />
          <NavItem icon={<Bike size={18} />} label="跑手管理" active={page === "runners"} onClick={() => setPage("runners")} />
        </nav>
        <div className="p-4">
          <button onClick={() => { localStorage.clear(); setToken(""); }} className="w-full py-2 rounded-lg text-sm text-[#f87171] flex items-center justify-center gap-2 hover:bg-[rgba(239,68,68,0.1)] transition">
            <LogOut size={16} /> 退出登录
          </button>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 glass-header z-50 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm" style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' }}>
            🦘
          </div>
          <span className="font-bold">OzRunner 后台</span>
        </div>
      </div>

      {/* Content */}
      <div className="md:ml-64 p-6 pt-16 md:pt-6">
        {page === "dashboard" && <DashboardView stats={stats} />}
        {page === "orders" && <OrdersView orders={orders} loading={loading} />}
        {page === "users" && <UsersView orders={orders} />}
        {page === "runners" && <RunnersView token={token} />}
      </div>
    </div>
  );
}

function NavItem({ icon, label, active, onClick }: { icon: React.ReactNode; label: string; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition ${active ? "text-[#a5b4fc] font-medium bg-[rgba(99,102,241,0.1)]" : "text-[#6b7280] hover:bg-[rgba(255,255,255,0.03)]"}`}>
      {icon} {label}
    </button>
  );
}

function LoginView({ onLogin }: { onLogin: (t: string) => void }) {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true); setError("");
    const res = await fetch(`${API}/auth`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "login", phone, password }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok || data.user.role !== "admin") {
      setError(data.error || "仅管理员可登录"); return;
    }
    onLogin(data.token);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-[#0a0a1a]">
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg" style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' }}>
        <span className="text-2xl">🦘</span>
      </div>
      <h1 className="text-2xl font-bold mb-1 gradient-text">OzRunner</h1>
      <p className="text-[#6b7280] text-sm mb-8">管理后台</p>
      <div className="w-full max-w-xs space-y-3">
        <div className="flex items-center gap-2 mb-2">
          <Shield size={16} className="text-[#6366f1]" />
          <span className="text-xs text-[#6b7280]">管理员专用入口</span>
        </div>
        <input className="dark-input" placeholder="管理员手机号" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <input className="dark-input" type="password" placeholder="密码" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="text-[#f87171] text-xs">{error}</p>}
        <button onClick={submit} disabled={loading} className="w-full py-3 rounded-lg text-white font-medium text-sm btn-gradient disabled:opacity-50">
          {loading ? "登录中..." : "登录"}
        </button>
      </div>
      <Link href="/" className="text-xs text-[#6b7280] mt-8">← 返回平台入口</Link>
    </div>
  );
}

function DashboardView({ stats }: { stats: DashboardStats | null }) {
  if (!stats) return <div className="text-center py-12 text-[#6b7280]">加载中...</div>;

  const cards = [
    { label: "总订单", value: stats.totalOrders, icon: <ShoppingBag size={20} />, color: "text-[#818cf8]", bg: "bg-[rgba(99,102,241,0.1)]" },
    { label: "今日订单", value: stats.todayOrders, icon: <TrendingUp size={20} />, color: "text-[#10b981]", bg: "bg-[rgba(16,185,129,0.1)]" },
    { label: "总用户", value: stats.totalUsers, icon: <Users size={20} />, color: "text-[#a5b4fc]", bg: "bg-[rgba(165,180,252,0.1)]" },
    { label: "总跑手", value: stats.totalRunners, icon: <Bike size={20} />, color: "text-[#f59e0b]", bg: "bg-[rgba(245,158,11,0.1)]" },
    { label: "活跃跑手", value: stats.activeRunners, icon: <CheckCircle size={20} />, color: "text-[#10b981]", bg: "bg-[rgba(16,185,129,0.1)]" },
    { label: "待处理", value: stats.pendingOrders, icon: <Clock size={20} />, color: "text-[#f87171]", bg: "bg-[rgba(239,68,68,0.1)]" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="section-tag mb-1">DASHBOARD</div>
          <h1 className="text-2xl font-bold">仪表盘</h1>
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="dark-card p-5">
            <div className={`w-10 h-10 rounded-lg ${c.bg} ${c.color} flex items-center justify-center mb-3`}>
              {c.icon}
            </div>
            <div className="text-2xl font-bold">{c.value}</div>
            <div className="text-xs text-[#6b7280]">{c.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function OrdersView({ orders, loading }: { orders: Order[]; loading: boolean }) {
  const statusMap: Record<string, { label: string; color: string }> = {
    pending: { label: "待接单", color: "bg-[#f59e0b] text-[#0a0a1a]" },
    accepted: { label: "已接单", color: "bg-[#6366f1] text-white" },
    picked_up: { label: "已取件", color: "bg-[#8b5cf6] text-white" },
    in_transit: { label: "配送中", color: "bg-[#fbbf24] text-[#0a0a1a]" },
    delivered: { label: "已完成", color: "bg-[#10b981] text-white" },
    cancelled: { label: "已取消", color: "bg-[#374151] text-[#9ca3af]" },
  };

  if (loading) return <div className="text-center py-12 text-[#6b7280]">加载中...</div>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="section-tag mb-1">ORDERS</div>
          <h1 className="text-2xl font-bold">订单管理</h1>
        </div>
      </div>
      <div className="dark-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[rgba(255,255,255,0.03)] text-[#6b7280] text-xs">
              <tr><th className="px-4 py-3 text-left">订单</th><th className="px-4 py-3 text-left">用户</th><th className="px-4 py-3 text-left">跑手</th><th className="px-4 py-3 text-left">金额</th><th className="px-4 py-3 text-left">状态</th></tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-[rgba(255,255,255,0.03)] transition">
                  <td className="px-4 py-3">
                    <div className="font-medium">{o.title}</div>
                    <div className="text-xs text-[#6b7280]">{o.toAddress}</div>
                  </td>
                  <td className="px-4 py-3 text-xs">{o.user?.name}</td>
                  <td className="px-4 py-3 text-xs">{o.runner?.name || "-"}</td>
                  <td className="px-4 py-3 font-medium">${o.price}</td>
                  <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full ${statusMap[o.status]?.color || "bg-[#374151]"}`}>{statusMap[o.status]?.label || o.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function UsersView({ orders }: { orders: Order[] }) {
  const users = orders.reduce((acc: any[], o) => {
    if (!acc.find((u) => u.phone === o.user?.phone)) acc.push({ name: o.user?.name, phone: o.user?.phone, orders: 0 });
    const u = acc.find((u) => u.phone === o.user?.phone);
    if (u) u.orders++;
    return acc;
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="section-tag mb-1">USERS</div>
          <h1 className="text-2xl font-bold">用户管理</h1>
        </div>
      </div>
      <div className="dark-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[rgba(255,255,255,0.03)] text-[#6b7280] text-xs">
              <tr><th className="px-4 py-3 text-left">姓名</th><th className="px-4 py-3 text-left">手机号</th><th className="px-4 py-3 text-left">订单数</th></tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {users.map((u) => (
                <tr key={u.phone} className="hover:bg-[rgba(255,255,255,0.03)] transition">
                  <td className="px-4 py-3 font-medium">{u.name}</td>
                  <td className="px-4 py-3 text-xs">{u.phone}</td>
                  <td className="px-4 py-3">{u.orders}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function RunnersView({ token }: { token: string }) {
  const [runners, setRunners] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API}/runners`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => { setRunners(d.runners || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, [token]);

  if (loading) return <div className="text-center py-12 text-[#6b7280]">加载中...</div>;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="section-tag mb-1">RUNNERS</div>
          <h1 className="text-2xl font-bold">跑手管理</h1>
        </div>
      </div>
      <div className="dark-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[rgba(255,255,255,0.03)] text-[#6b7280] text-xs">
              <tr><th className="px-4 py-3 text-left">姓名</th><th className="px-4 py-3 text-left">手机号</th><th className="px-4 py-3 text-left">评分</th><th className="px-4 py-3 text-left">余额</th><th className="px-4 py-3 text-left">状态</th></tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {runners.map((r) => (
                <tr key={r.id} className="hover:bg-[rgba(255,255,255,0.03)] transition">
                  <td className="px-4 py-3 font-medium">{r.name}</td>
                  <td className="px-4 py-3 text-xs">{r.phone}</td>
                  <td className="px-4 py-3">{r.runnerRating?.toFixed(1) || "0.0"}</td>
                  <td className="px-4 py-3 font-medium">${r.runnerBalance?.toFixed(2) || "0.00"}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${r.runnerStatus === "active" ? "bg-[rgba(16,185,129,0.15)] text-[#10b981]" : "bg-[rgba(245,158,11,0.15)] text-[#f59e0b]"}`}>
                      {r.runnerStatus === "active" ? "已认证" : "审核中"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
