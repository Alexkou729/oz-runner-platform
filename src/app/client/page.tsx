"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Package, MapPin, Plus, ChevronLeft, Home, List, User, LogOut } from "lucide-react";
import type { Order } from "@/types";

const API = "/api";

export default function ClientPage() {
  const [token, setToken] = useState<string>("");
  const [user, setUser] = useState<any>(null);
  const [page, setPage] = useState<"home" | "orders" | "new" | "profile">("home");
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const t = localStorage.getItem("client_token");
    const u = localStorage.getItem("client_user");
    if (t) setToken(t);
    if (u) setUser(JSON.parse(u));
  }, []);

  useEffect(() => {
    if (!token || page !== "orders") return;
    setLoading(true);
    fetch(`${API}/orders?mine=true`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => { setOrders(d.orders || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, [token, page]);

  if (!token) return <LoginView onLogin={(t, u) => { setToken(t); setUser(u); localStorage.setItem("client_token", t); localStorage.setItem("client_user", JSON.stringify(u)); }} />;

  return (
    <div className="min-h-screen bg-apple-bg max-w-md mx-auto relative">
      {/* Header */}
      <div className="sticky top-0 z-50 glass px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gradient-blue flex items-center justify-center text-white text-sm">🦘</div>
          <span className="font-semibold">OzRunner</span>
        </div>
        <span className="text-xs text-apple-muted">{user?.name}</span>
      </div>

      {/* Content */}
      <div className="p-4 pb-24">
        {page === "home" && <HomeView token={token} onNew={() => setPage("new")} />}
        {page === "orders" && <OrdersView orders={orders} loading={loading} />}
        {page === "new" && <NewOrderView token={token} onDone={() => setPage("orders")} />}
        {page === "profile" && <ProfileView user={user} onLogout={() => { localStorage.clear(); setToken(""); setUser(null); }} />}
      </div>

      {/* Bottom Nav */}
      <div className="fixed bottom-0 left-0 right-0 glass border-t border-gray-200/50 max-w-md mx-auto">
        <div className="flex justify-around py-2">
          <button onClick={() => setPage("home")} className={`flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg ${page === "home" ? "text-apple-blue" : "text-apple-muted"}`}>
            <Home size={20} /><span className="text-[10px]">首页</span>
          </button>
          <button onClick={() => setPage("orders")} className={`flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg ${page === "orders" ? "text-apple-blue" : "text-apple-muted"}`}>
            <List size={20} /><span className="text-[10px]">订单</span>
          </button>
          <button onClick={() => setPage("new")} className="flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg text-apple-blue">
            <div className="w-10 h-10 rounded-full gradient-blue flex items-center justify-center text-white -mt-3 shadow-lg"><Plus size={20} /></div>
          </button>
          <button onClick={() => setPage("profile")} className={`flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg ${page === "profile" ? "text-apple-blue" : "text-apple-muted"}`}>
            <User size={20} /><span className="text-[10px]">我的</span>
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
      body: JSON.stringify({ action: mode, phone, password, name, role: "customer" }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) { setError(data.error || "请求失败"); return; }
    onLogin(data.token, data.user);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6">
      <div className="w-16 h-16 rounded-2xl gradient-blue flex items-center justify-center mb-6 shadow-lg"><span className="text-2xl">🦘</span></div>
      <h1 className="text-2xl font-bold mb-1">OzRunner</h1>
      <p className="text-apple-muted text-sm mb-8">用户端</p>
      <div className="w-full max-w-xs space-y-3">
        <div className="flex gap-2 mb-2">
          <button onClick={() => setMode("login")} className={`flex-1 py-2 rounded-lg text-sm font-medium ${mode === "login" ? "bg-apple-text text-white" : "bg-gray-100 text-gray-600"}`}>登录</button>
          <button onClick={() => setMode("register")} className={`flex-1 py-2 rounded-lg text-sm font-medium ${mode === "register" ? "bg-apple-text text-white" : "bg-gray-100 text-gray-600"}`}>注册</button>
        </div>
        {mode === "register" && <input className="ios-input w-full text-sm" placeholder="姓名" value={name} onChange={(e) => setName(e.target.value)} />}
        <input className="ios-input w-full text-sm" placeholder="手机号" value={phone} onChange={(e) => setPhone(e.target.value)} />
        <input className="ios-input w-full text-sm" type="password" placeholder="密码" value={password} onChange={(e) => setPassword(e.target.value)} />
        {error && <p className="text-apple-red text-xs">{error}</p>}
        <button onClick={submit} disabled={loading} className="w-full py-3 rounded-xl gradient-blue text-white font-medium text-sm disabled:opacity-50">{loading ? "处理中..." : mode === "login" ? "登录" : "注册"}</button>
      </div>
      <Link href="/" className="text-xs text-apple-muted mt-8">← 返回入口</Link>
    </div>
  );
}

function HomeView({ token, onNew }: { token: string; onNew: () => void }) {
  const [stats, setStats] = useState({ orders: 0, active: 0 });
  useEffect(() => {
    fetch(`${API}/orders?mine=true`, { headers: { Authorization: `Bearer ${token}` } })
      .then((r) => r.json())
      .then((d) => {
        const orders = d.orders || [];
        setStats({ orders: orders.length, active: orders.filter((o: Order) => o.status !== "delivered" && o.status !== "cancelled").length });
      });
  }, [token]);

  return (
    <div className="space-y-4">
      <div className="glass ios-card p-4">
        <h2 className="font-semibold mb-3">我的订单</h2>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-xl p-3 text-center"><div className="text-2xl font-bold text-apple-blue">{stats.orders}</div><div className="text-xs text-apple-muted">总订单</div></div>
          <div className="bg-white rounded-xl p-3 text-center"><div className="text-2xl font-bold text-apple-orange">{stats.active}</div><div className="text-xs text-apple-muted">进行中</div></div>
        </div>
      </div>

      <div className="glass ios-card p-4">
        <h2 className="font-semibold mb-3">快速下单</h2>
        <div className="grid grid-cols-2 gap-3">
          <button onClick={onNew} className="bg-white rounded-xl p-4 text-center ios-btn hover:shadow-md">
            <div className="text-2xl mb-1">🛒</div><div className="text-sm font-medium">帮我买</div><div className="text-xs text-apple-muted">代购商品</div>
          </button>
          <button onClick={onNew} className="bg-white rounded-xl p-4 text-center ios-btn hover:shadow-md">
            <div className="text-2xl mb-1">🚚</div><div className="text-sm font-medium">帮我送</div><div className="text-xs text-apple-muted">同城配送</div>
          </button>
          <button onClick={onNew} className="bg-white rounded-xl p-4 text-center ios-btn hover:shadow-md">
            <div className="text-2xl mb-1">📦</div><div className="text-sm font-medium">帮我取</div><div className="text-xs text-apple-muted">上门取件</div>
          </button>
          <button onClick={onNew} className="bg-white rounded-xl p-4 text-center ios-btn hover:shadow-md">
            <div className="text-2xl mb-1">⏰</div><div className="text-sm font-medium">帮我排</div><div className="text-xs text-apple-muted">排队代办</div>
          </button>
        </div>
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
  if (!orders.length) return <div className="text-center py-12 text-apple-muted">暂无订单</div>;

  return (
    <div className="space-y-3">
      <h2 className="font-semibold">我的订单</h2>
      {orders.map((o) => (
        <div key={o.id} className="glass ios-card p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium text-sm">{o.title}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${statusMap[o.status]?.color || "bg-gray-200"}`}>{statusMap[o.status]?.label || o.status}</span>
          </div>
          <p className="text-xs text-apple-muted mb-1">{o.type === "buy" ? "🛒 帮我买" : o.type === "deliver" ? "🚚 帮我送" : o.type === "pickup" ? "📦 帮我取" : "⏰ 帮我排"} · {o.toAddress}</p>
          <p className="text-xs text-apple-muted">{new Date(o.createdAt).toLocaleString("zh-CN")}</p>
          <div className="flex items-center justify-between mt-2">
            <span className="text-sm font-semibold text-apple-blue">${o.price}</span>
            {o.status === "delivered" && !o.rating && <span className="text-xs text-apple-orange">待评价</span>}
          </div>
        </div>
      ))}
    </div>
  );
}

function NewOrderView({ token, onDone }: { token: string; onDone: () => void }) {
  const [type, setType] = useState("deliver");
  const [title, setTitle] = useState("");
  const [toAddress, setToAddress] = useState("");
  const [fromAddress, setFromAddress] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    const res = await fetch(`${API}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({ type, title, toAddress, fromAddress, price, description, items: [] }),
    });
    setLoading(false);
    if (res.ok) onDone();
  };

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <button onClick={() => onDone()} className="p-1"><ChevronLeft size={20} /></button>
        <h2 className="font-semibold">发布订单</h2>
      </div>
      <div className="space-y-3">
        <div className="flex gap-2">
          {[
            { key: "buy", icon: "🛒", label: "帮我买" },
            { key: "deliver", icon: "🚚", label: "帮我送" },
            { key: "pickup", icon: "📦", label: "帮我取" },
            { key: "queue", icon: "⏰", label: "帮我排" },
          ].map((t) => (
            <button key={t.key} onClick={() => setType(t.key)} className={`flex-1 py-2 rounded-xl text-xs font-medium ${type === t.key ? "gradient-blue text-white" : "bg-white text-apple-muted"}`}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>
        <input className="ios-input w-full text-sm" placeholder="订单标题（如：买杯咖啡）" value={title} onChange={(e) => setTitle(e.target.value)} />
        <input className="ios-input w-full text-sm" placeholder="送达地址" value={toAddress} onChange={(e) => setToAddress(e.target.value)} />
        <input className="ios-input w-full text-sm" placeholder="取货地址（可选）" value={fromAddress} onChange={(e) => setFromAddress(e.target.value)} />
        <input className="ios-input w-full text-sm" placeholder="预算价格（AUD）" value={price} onChange={(e) => setPrice(e.target.value)} />
        <textarea className="ios-input w-full text-sm h-20 resize-none" placeholder="详细描述（商品、要求、备注等）" value={description} onChange={(e) => setDescription(e.target.value)} />
        <button onClick={submit} disabled={loading || !title || !toAddress} className="w-full py-3 rounded-xl gradient-blue text-white font-medium text-sm disabled:opacity-50">{loading ? "发布中..." : "发布订单"}</button>
      </div>
    </div>
  );
}

function ProfileView({ user, onLogout }: { user: any; onLogout: () => void }) {
  return (
    <div className="space-y-4">
      <div className="glass ios-card p-4 flex items-center gap-3">
        <div className="w-14 h-14 rounded-full gradient-blue flex items-center justify-center text-white text-xl">👤</div>
        <div>
          <div className="font-semibold">{user?.name}</div>
          <div className="text-xs text-apple-muted">{user?.phone}</div>
        </div>
      </div>
      <button onClick={onLogout} className="w-full py-3 rounded-xl bg-apple-red text-white font-medium text-sm flex items-center justify-center gap-2"><LogOut size={16} /> 退出登录</button>
      <Link href="/" className="block text-center text-xs text-apple-muted">← 返回平台入口</Link>
    </div>
  );
}
