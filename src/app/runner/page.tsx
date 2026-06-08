"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Bike, List, DollarSign, User, LogOut, Check, MapPin, Clock, ArrowRight, Star } from "lucide-react";
import type { Order } from "@/types";

const API = "/api";

export default function RunnerPage() {
  const [token, setToken] = useState<string>("");
  const [user, setUser] = useState<any>(null);
  const [page, setPage] = useState<"home" | "orders" | "earnings" | "profile">("home");
  const [availableOrders, setAvailableOrders] = useState<Order[]>([]);
  const [myOrders, setMyOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const t = localStorage.getItem("runner_token");
    const u = localStorage.getItem("runner_user");
    if (t) setToken(t);
    if (u) setUser(JSON.parse(u));
  }, []);

  useEffect(() => {
    if (!token) return;
    if (page === "home") {
      fetch(`${API}/orders?status=pending`, { headers: { Authorization: `Bearer ${token}` } })
        .then((r) => r.json())
        .then((d) => setAvailableOrders(d.orders || []));
    }
    if (page === "orders") {
      setLoading(true);
      fetch(`${API}/orders?mine=true&status=accepted`, { headers: { Authorization: `Bearer ${token}` } })
        .then((r) => r.json())
        .then((d) => { setMyOrders(d.orders || []); setLoading(false); })
        .catch(() => setLoading(false));
    }
  }, [token, page]);

  if (!token) return <LoginView onLogin={(t, u) => { setToken(t); setUser(u); localStorage.setItem("runner_token", t); localStorage.setItem("runner_user", JSON.stringify(u)); }} />;

  return (
    <div className="min-h-screen bg-[#0a0a1a] max-w-md mx-auto relative">
      <div className="sticky top-0 z-50 glass-header px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold" style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' }}>
            🦘
          </div>
          <span className="font-bold text-sm">OzRunner</span>
        </div>
        <span className="text-xs text-[#9ca3af]">{user?.name}</span>
      </div>

      <div className="p-4 pb-24">
        {page === "home" && <HomeView token={token} orders={availableOrders} onAccept={() => setPage("orders")} />}
        {page === "orders" && <OrdersView orders={myOrders} loading={loading} token={token} onRefresh={() => setPage("orders")} />}
        {page === "earnings" && <EarningsView user={user} />}
        {page === "profile" && <ProfileView user={user} onLogout={() => { localStorage.clear(); setToken(""); setUser(null); }} />}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bottom-nav max-w-md mx-auto">
        <div className="flex justify-around py-2">
          <button onClick={() => setPage("home")} className={`flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg text-xs ${page === "home" ? "text-[#818cf8]" : "text-[#6b7280]"}`}>
            <Bike size={18} /><span>接单</span>
          </button>
          <button onClick={() => setPage("orders")} className={`flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg text-xs ${page === "orders" ? "text-[#818cf8]" : "text-[#6b7280]"}`}>
            <List size={18} /><span>订单</span>
          </button>
          <button onClick={() => setPage("earnings")} className={`flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg text-xs ${page === "earnings" ? "text-[#818cf8]" : "text-[#6b7280]"}`}>
            <DollarSign size={18} /><span>收益</span>
          </button>
          <button onClick={() => setPage("profile")} className={`flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg text-xs ${page === "profile" ? "text-[#818cf8]" : "text-[#6b7280]"}`}>
            <User size={18} /><span>我的</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function LoginView({ onLogin }: { onLogin: (t: string, u: any) => void }) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true); setError("");
    const res = await fetch(`${API}/auth`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: mode, phone, password, name, role: "runner" }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) { setError(data.error || "请求失败"); return; }
    onLogin(data.token, data.user);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-[#0a0a1a]">
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg" style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' }}>
        <span className="text-2xl">🦘</span>
      </div>
      <h1 className="text-2xl font-bold mb-1 gradient-text">OzRunner</h1>
      <p className="text-[#6b7280] text-sm mb-8">跑手端</p>
      <div className="w-full max-w-xs space-y-3">
        <div className="flex gap-2 mb-2">
          <button onClick={() => setMode("login")} className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${mode === "login" ? "text-white" : "text-[#6b7280] bg-[rgba(255,255,255,0.04)]"}`}
            style={mode === "login" ? { background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' } : {}}>
            登录
          </button>
          <button onClick={() => setMode("register")} className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${mode === "register" ? "text-white" : "text-[#6b7280] bg-[rgba(255,255,255,0.04)]"}`}
            style={mode === "register" ? { background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' } : {}}>
            注册
          </button>
        </div>
        {mode === "register" && <input className="dark-input" placeholder="姓名" value={name} onChange={(e) => setName(e.target.value)} />}
        <input className="dark-input" placeholder="手机号" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <input className="dark-input" type="password" placeholder="密码" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="text-[#f87171] text-xs">{error}</p>}
        <button onClick={submit} disabled={loading} className="w-full py-3 rounded-lg text-white font-medium text-sm btn-gradient disabled:opacity-50">
          {loading ? "处理中..." : mode === "login" ? "登录" : "注册"}
        </button>
      </div>
      <Link href="/" className="text-xs text-[#6b7280] mt-8">← 返回入口</Link>
    </div>
  );
}

function HomeView({ token, orders, onAccept }: { token: string; orders: Order[]; onAccept: () => void }) {
  const [accepting, setAccepting] = useState<string | null>(null);

  const accept = async (orderId: string) => {
    setAccepting(orderId);
    const res = await fetch(`${API}/orders`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ id: orderId, action: "accept" }),
    });
    setAccepting(null);
    if (res.ok) onAccept();
  };

  return (
    <div className="space-y-4">
      <div className="text-center py-4">
        <div className="badge mb-3">🔥 接单大厅</div>
        <h1 className="text-2xl font-bold gradient-text">可接订单</h1>
        <p className="text-xs text-[#6b7280] mt-1">{orders.length} 个订单等待接单</p>
      </div>

      {orders.length === 0 ? (
        <div className="text-center py-12 text-[#6b7280]">暂无待接订单</div>
      ) : (
        <div className="space-y-3">
          {orders.map((o) => (
            <div key={o.id} className="dark-card p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-sm">{o.title}</span>
                <span className="text-sm font-bold text-[#818cf8]">${o.price}</span>
              </div>
              <p className="text-xs text-[#6b7280] mb-1">{o.type === "buy" ? "🛒 帮我买" : o.type === "deliver" ? "🚚 帮我送" : o.type === "pickup" ? "📦 帮我取" : "⏰ 帮我排"}</p>
              <p className="text-xs text-[#6b7280] flex items-center gap-1"><MapPin size={10} /> {o.toAddress}</p>
              {o.description && <p className="text-xs text-[#6b7280] mt-1">{o.description}</p>}
              <button onClick={() => accept(o.id)} disabled={accepting === o.id} className="w-full mt-3 py-2 rounded-lg text-white text-sm font-medium btn-gradient disabled:opacity-50">
                {accepting === o.id ? "接单中..." : "立即接单"}
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function OrdersView({ orders, loading, token, onRefresh }: { orders: Order[]; loading: boolean; token: string; onRefresh: () => void }) {
  const statusMap: Record<string, { label: string; color: string; next?: string }> = {
    accepted: { label: "已接单", color: "bg-[#6366f1] text-white", next: "picked_up" },
    picked_up: { label: "已取件", color: "bg-[#8b5cf6] text-white", next: "in_transit" },
    in_transit: { label: "配送中", color: "bg-[#fbbf24] text-[#0a0a1a]", next: "delivered" },
  };

  const updateStatus = async (id: string, status: string) => {
    await fetch(`${API}/orders`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ id, action: "update_status", status }),
    });
    onRefresh();
  };

  if (loading) return <div className="text-center py-12 text-[#6b7280]">加载中...</div>;
  if (!orders.length) return <div className="text-center py-12 text-[#6b7280]">暂无进行中订单</div>;

  return (
    <div className="space-y-3">
      <div className="section-tag mb-2">MY DELIVERIES</div>
      {orders.map((o) => (
        <div key={o.id} className="dark-card p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium text-sm">{o.title}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${statusMap[o.status]?.color || "bg-[#374151]"}`}>{statusMap[o.status]?.label || o.status}</span>
          </div>
          <p className="text-xs text-[#6b7280] mb-1">{o.user?.name} · {o.user?.phone}</p>
          <p className="text-xs text-[#6b7280] flex items-center gap-1"><MapPin size={10} /> {o.toAddress}</p>
          {statusMap[o.status]?.next && (
            <button onClick={() => updateStatus(o.id, statusMap[o.status].next!)} className="w-full mt-3 py-2 rounded-lg text-white text-sm font-medium" style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' }}>
              {o.status === "accepted" ? "确认取件" : o.status === "picked_up" ? "开始配送" : "确认送达"}
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

function EarningsView({ user }: { user: any }) {
  return (
    <div className="space-y-4">
      <div className="text-center py-4">
        <div className="badge mb-3">💰 收益中心</div>
        <h1 className="text-2xl font-bold gradient-text">账户余额</h1>
      </div>
      <div className="dark-card p-6 text-center">
        <div className="text-4xl font-extrabold text-[#818cf8] mb-1">${user?.runnerBalance?.toFixed(2) || "0.00"}</div>
        <div className="text-xs text-[#6b7280]">可用余额</div>
        <div className="grid grid-cols-2 gap-3 mt-4">
          <div className="bg-[rgba(255,255,255,0.04)] rounded-xl p-3">
            <div className="text-lg font-bold">{user?.totalDeliveries || 0}</div>
            <div className="text-xs text-[#6b7280]">完成单数</div>
          </div>
          <div className="bg-[rgba(255,255,255,0.04)] rounded-xl p-3">
            <div className="text-lg font-bold">{user?.runnerRating?.toFixed(1) || "0.0"}</div>
            <div className="text-xs text-[#6b7280]">评分</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProfileView({ user, onLogout }: { user: any; onLogout: () => void }) {
  return (
    <div className="space-y-4">
      <div className="dark-card p-4 flex items-center gap-3">
        <div className="w-14 h-14 rounded-full flex items-center justify-center text-white text-xl" style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' }}>
          🏃
        </div>
        <div>
          <div className="font-semibold">{user?.name}</div>
          <div className="text-xs text-[#6b7280]">{user?.phone}</div>
          <div className="text-xs text-[#10b981] mt-0.5">{user?.runnerStatus === "active" ? "✅ 已认证" : "⏳ 审核中"}</div>
        </div>
      </div>
      <button onClick={onLogout} className="w-full py-3 rounded-lg text-white font-medium text-sm flex items-center justify-center gap-2" style={{ background: 'linear-gradient(135deg,#ef4444,#dc2626)' }}>
        <LogOut size={16} /> 退出登录
      </button>
      <Link href="/" className="block text-center text-xs text-[#6b7280]">← 返回平台入口</Link>
    </div>
  );
}
