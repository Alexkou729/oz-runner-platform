"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { LayoutDashboard, ShoppingBag, Users, Bike, LogOut, TrendingUp, Clock, CheckCircle, XCircle } from "lucide-react";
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
    <div className="min-h-screen bg-apple-bg">
      {/* Sidebar */}
      <div className="fixed left-0 top-0 h-full w-64 bg-white border-r border-gray-200/50 z-50 hidden md:flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-purple flex items-center justify-center text-white text-lg">🦘</div>
          <div>
            <div className="font-bold">OzRunner</div>
            <div className="text-xs text-apple-muted">管理后台</div>
          </div>
        </div>
        <nav className="flex-1 px-4 space-y-1">
          <NavItem icon={<LayoutDashboard size={18} />} label="仪表盘" active={page === "dashboard"} onClick={() => setPage("dashboard")} />
          <NavItem icon={<ShoppingBag size={18} />} label="订单管理" active={page === "orders"} onClick={() => setPage("orders")} />
          <NavItem icon={<Users size={18} />} label="用户管理" active={page === "users"} onClick={() => setPage("users")} />
          <NavItem icon={<Bike size={18} />} label="跑手管理" active={page === "runners"} onClick={() => setPage("runners")} />
        </nav>
        <div className="p-4">
          <button onClick={() => { localStorage.clear(); setToken(""); }} className="w-full py-2 rounded-lg text-sm text-apple-red flex items-center justify-center gap-2 hover:bg-red-50 transition">
            <LogOut size={16} /> 退出登录
          </button>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 glass z-50 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gradient-purple flex items-center justify-center text-white text-sm">🦘</div>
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
    <button onClick={onClick} className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition ${active ? "bg-purple-50 text-apple-purple font-medium" : "text-gray-600 hover:bg-gray-50"}`}>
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
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      <div className="w-16 h-16 rounded-2xl gradient-purple flex items-center justify-center mb-6 shadow-lg"><span className="text-2xl">🦘</span></div>
      <h1 className="text-2xl font-bold mb-1">OzRunner</h1>
      <p className="text-apple-muted text-sm mb-8">管理后台</p>
      <div className="w-full max-w-xs space-y-3">
        <input className="ios-input w-full text-sm" placeholder="管理员手机号" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <input className="ios-input w-full text-sm" type="password" placeholder="密码" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="text-apple-red text-xs">{error}</p>}
        <button onClick={submit} disabled={loading} className="w-full py-3 rounded-xl gradient-purple text-white font-medium text-sm disabled:opacity-50">{loading ? "登录中..." : "登录"}</button>
      </div>
      <Link href="/" className="text-xs text-apple-muted mt-8">← 返回平台入口</Link>
    </div>
  );
}

function DashboardView({ stats }: { stats: DashboardStats | null }) {
  if (!stats) return <div className="text-center py-12 text-apple-muted">加载中...</div>;

  const cards = [
    { label: "总订单", value: stats.totalOrders, icon: <ShoppingBag size={20} />, color: "bg-blue-50 text-apple-blue" },
    { label: "今日订单", value: stats.todayOrders, icon: <TrendingUp size={20} />, color: "bg-green-50 text-apple-green" },
    { label: "总用户", value: stats.totalUsers, icon: <Users size={20} />, color: "bg-purple-50 text-apple-purple" },
    { label: "总跑手", value: stats.totalRunners, icon: <Bike size={20} />, color: "bg-orange-50 text-apple-orange" },
    { label: "活跃跑手", value: stats.activeRunners, icon: <CheckCircle size={20} />, color: "bg-green-50 text-apple-green" },
    { label: "待处理订单", value: stats.pendingOrders, icon: <Clock size={20} />, color: "bg-red-50 text-apple-red" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">仪表盘</h1>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {cards.map((c) => (
          <div key={c.label} className="bg-white rounded-xl p-4 shadow-sm">
            <div className={`w-10 h-10 rounded-lg ${c.color} flex items-center justify-center mb-3`}>{c.icon}</div>
            <div className="text-2xl font-bold">{c.value}</div>
            <div className="text-xs text-apple-muted">{c.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function OrdersView({ orders, loading }: { orders: Order[]; loading: boolean }) {
  const statusMap: Record<string, { label: string; color: string }> = {
    pending: { label: "待接单", color: "bg-apple-orange text-white" },
    accepted: { label: "已接单", color: "bg-apple-blue text-white" },
    picked_up: { label: "已取件", color: "bg-apple-purple text-white" },
    in_transit: { label: "配送中", color: "bg-apple-yellow text-apple-text" },
    delivered: { label: "已完成", color: "bg-apple-green text-white" },
    cancelled: { label: "已取消", color: "bg-gray-200 text-gray-600" },
  };

  if (loading) return <div className="text-center py-12 text-apple-muted">加载中...</div>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">订单管理</h1>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs">
              <tr><th className="px-4 py-3 text-left">订单</th><th className="px-4 py-3 text-left">用户</th><th className="px-4 py-3 text-left">跑手</th><th className="px-4 py-3 text-left">金额</th><th className="px-4 py-3 text-left">状态</th></tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {orders.map((o) => (
                <tr key={o.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="font-medium">{o.title}</div>
                    <div className="text-xs text-apple-muted">{o.toAddress}</div>
                  </td>
                  <td className="px-4 py-3 text-xs">{o.user?.name}</td>
                  <td className="px-4 py-3 text-xs">{o.runner?.name || "-"}</td>
                  <td className="px-4 py-3 font-medium">${o.price}</td>
                  <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full ${statusMap[o.status]?.color || "bg-gray-200"}`}>{statusMap[o.status]?.label || o.status}</span></td>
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
      <h1 className="text-2xl font-bold">用户管理</h1>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs">
              <tr><th className="px-4 py-3 text-left">姓名</th><th className="px-4 py-3 text-left">手机号</th><th className="px-4 py-3 text-left">订单数</th></tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map((u) => (
                <tr key={u.phone} className="hover:bg-gray-50">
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

  if (loading) return <div className="text-center py-12 text-apple-muted">加载中...</div>;

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">跑手管理</h1>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 text-gray-500 text-xs">
              <tr><th className="px-4 py-3 text-left">姓名</th><th className="px-4 py-3 text-left">手机号</th><th className="px-4 py-3 text-left">评分</th><th className="px-4 py-3 text-left">余额</th><th className="px-4 py-3 text-left">状态</th></tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {runners.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{r.name}</td>
                  <td className="px-4 py-3 text-xs">{r.phone}</td>
                  <td className="px-4 py-3">{r.runnerRating?.toFixed(1) || "0.0"}</td>
                  <td className="px-4 py-3 font-medium">${r.runnerBalance?.toFixed(2) || "0.00"}</td>
                  <td className="px-4 py-3"><span className={`text-xs px-2 py-0.5 rounded-full ${r.runnerStatus === "active" ? "bg-green-100 text-green-600" : "bg-yellow-100 text-yellow-600"}`}>{r.runnerStatus === "active" ? "已认证" : "审核中"}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
