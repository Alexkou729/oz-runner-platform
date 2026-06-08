"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Plus, ChevronLeft, Home, List, User, ShoppingCart, Truck, Package, Clock, ArrowRight, MapPin, Send } from "lucide-react";
import type { Order } from "@/types";

const API = "/api";

export default function ClientPage() {
  const [page, setPage] = useState<"home" | "orders" | "new" | "profile">("home");
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (page !== "orders") return;
    setLoading(true);
    fetch(`${API}/orders?mine=true`)
      .then((r) => r.json())
      .then((d) => { setOrders(d.orders || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, [page]);

  return (
    <div className="min-h-screen bg-[#0a0a1a] max-w-md mx-auto relative">
      <div className="sticky top-0 z-50 glass-header px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold" style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' }}>
            🦘
          </div>
          <span className="font-bold text-sm">OzRunner</span>
        </div>
        <span className="text-xs text-[#9ca3af]">访客</span>
      </div>

      <div className="p-4 pb-24">
        {page === "home" && <HomeView onNew={() => setPage("new")} />}
        {page === "orders" && <OrdersView orders={orders} loading={loading} />}
        {page === "new" && <NewOrderView onDone={() => setPage("orders")} />}
        {page === "profile" && <ProfileView />}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bottom-nav max-w-md mx-auto">
        <div className="flex justify-around py-2">
          <button onClick={() => setPage("home")} className={`flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg text-xs ${page === "home" ? "text-[#818cf8]" : "text-[#6b7280]"}`}>
            <Home size={18} /><span>首页</span>
          </button>
          <button onClick={() => setPage("orders")} className={`flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg text-xs ${page === "orders" ? "text-[#818cf8]" : "text-[#6b7280]"}`}>
            <List size={18} /><span>订单</span>
          </button>
          <button onClick={() => setPage("new")} className="flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg text-[#818cf8]">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white -mt-3 shadow-lg" style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' }}>
              <Plus size={18} />
            </div>
          </button>
          <button onClick={() => setPage("profile")} className={`flex flex-col items-center gap-0.5 px-4 py-1 rounded-lg text-xs ${page === "profile" ? "text-[#818cf8]" : "text-[#6b7280]"}`}>
            <User size={18} /><span>我的</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function HomeView({ onNew }: { onNew: () => void }) {
  const [stats, setStats] = useState({ orders: 0, active: 0 });
  useEffect(() => {
    fetch(`${API}/orders?mine=true`)
      .then((r) => r.json())
      .then((d) => {
        const orders = d.orders || [];
        setStats({ orders: orders.length, active: orders.filter((o: Order) => o.status !== "delivered" && o.status !== "cancelled").length });
      });
  }, []);

  return (
    <div className="space-y-4">
      {/* Hero mini */}
      <div className="text-center py-6">
        <div className="badge mb-3">✨ 访客模式</div>
        <h1 className="text-2xl font-bold gradient-text mb-1">OzRunner</h1>
        <p className="text-xs text-[#6b7280]">澳洲跑腿服务 · 即时下单</p>
      </div>

      {/* Stats */}
      <div className="dark-card p-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl font-extrabold text-[#818cf8]">{stats.orders}</div>
            <div className="text-xs text-[#6b7280]">总订单</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-extrabold text-[#818cf8]">{stats.active}</div>
            <div className="text-xs text-[#6b7280]">进行中</div>
          </div>
        </div>
      </div>

      {/* Quick Order */}
      <div>
        <div className="section-tag mb-3">QUICK ORDER</div>
        <div className="grid grid-cols-2 gap-3">
          <button onClick={onNew} className="dark-card p-4 text-center group">
            <div className="w-10 h-10 rounded-lg bg-[rgba(99,102,241,0.15)] flex items-center justify-center text-[#a5b4fc] mx-auto mb-2">
              <ShoppingCart size={20} />
            </div>
            <div className="font-semibold text-sm">帮我买</div>
            <div className="text-xs text-[#6b7280]">代购商品</div>
          </button>
          <button onClick={onNew} className="dark-card p-4 text-center group">
            <div className="w-10 h-10 rounded-lg bg-[rgba(99,102,241,0.15)] flex items-center justify-center text-[#a5b4fc] mx-auto mb-2">
              <Truck size={20} />
            </div>
            <div className="font-semibold text-sm">帮我送</div>
            <div className="text-xs text-[#6b7280]">同城配送</div>
          </button>
          <button onClick={onNew} className="dark-card p-4 text-center group">
            <div className="w-10 h-10 rounded-lg bg-[rgba(99,102,241,0.15)] flex items-center justify-center text-[#a5b4fc] mx-auto mb-2">
              <Package size={20} />
            </div>
            <div className="font-semibold text-sm">帮我取</div>
            <div className="text-xs text-[#6b7280]">上门取件</div>
          </button>
          <button onClick={onNew} className="dark-card p-4 text-center group">
            <div className="w-10 h-10 rounded-lg bg-[rgba(99,102,241,0.15)] flex items-center justify-center text-[#a5b4fc] mx-auto mb-2">
              <Clock size={20} />
            </div>
            <div className="font-semibold text-sm">帮我排</div>
            <div className="text-xs text-[#6b7280]">排队代办</div>
          </button>
        </div>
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
  if (!orders.length) return <div className="text-center py-12 text-[#6b7280]">暂无订单</div>;

  return (
    <div className="space-y-3">
      <div className="section-tag mb-2">MY ORDERS</div>
      {orders.map((o) => (
        <div key={o.id} className="dark-card p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium text-sm">{o.title}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${statusMap[o.status]?.color || "bg-[#374151]"}`}>
              {statusMap[o.status]?.label || o.status}
            </span>
          </div>
          <p className="text-xs text-[#6b7280] mb-1">{o.type === "buy" ? "🛒 帮我买" : o.type === "deliver" ? "🚚 帮我送" : o.type === "pickup" ? "📦 帮我取" : "⏰ 帮我排"} · {o.toAddress}</p>
          <p className="text-xs text-[#6b7280]">{new Date(o.createdAt).toLocaleString("zh-CN")}</p>
          <div className="flex items-center justify-between mt-2">
            <span className="text-sm font-bold text-[#818cf8]">${o.price}</span>
            {o.status === "delivered" && !o.rating && <span className="text-xs text-[#f59e0b]">待评价</span>}
          </div>
        </div>
      ))}
    </div>
  );
}

function NewOrderView({ onDone }: { onDone: () => void }) {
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
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type, title, toAddress, fromAddress, price, description, items: [] }),
    });
    setLoading(false);
    if (res.ok) onDone();
  };

  const typeOptions = [
    { key: "buy", icon: ShoppingCart, label: "帮我买" },
    { key: "deliver", icon: Truck, label: "帮我送" },
    { key: "pickup", icon: Package, label: "帮我取" },
    { key: "queue", icon: Clock, label: "帮我排" },
  ];

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <button onClick={() => onDone()} className="p-1 text-[#9ca3af] hover:text-white transition"><ChevronLeft size={20} /></button>
        <h2 className="font-bold">发布订单</h2>
      </div>
      <div className="space-y-3">
        <div className="flex gap-2">
          {typeOptions.map((t) => (
            <button key={t.key} onClick={() => setType(t.key)}
              className={`flex-1 py-2 rounded-lg text-xs font-medium flex flex-col items-center gap-1 transition ${type === t.key ? "text-white" : "text-[#6b7280] bg-[rgba(255,255,255,0.04)]"}`}
              style={type === t.key ? { background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' } : {}}>
              <t.icon size={16} /> {t.label}
            </button>
          ))}
        </div>
        <input className="dark-input" placeholder="订单标题（如：买杯咖啡）" value={title} onChange={(e) => setTitle(e.target.value)} />
        <div className="relative">
          <MapPin size={14} className="absolute left-3 top-3.5 text-[#6b7280]" />
          <input className="dark-input pl-9" placeholder="送达地址" value={toAddress} onChange={(e) => setToAddress(e.target.value)} />
        </div>
        <div className="relative">
          <Send size={14} className="absolute left-3 top-3.5 text-[#6b7280]" />
          <input className="dark-input pl-9" placeholder="取货地址（可选）" value={fromAddress} onChange={(e) => setFromAddress(e.target.value)} />
        </div>
        <input className="dark-input" placeholder="预算价格（AUD）" value={price} onChange={(e) => setPrice(e.target.value)} />
        <textarea className="dark-input h-20 resize-none" placeholder="详细描述（商品、要求、备注等）" value={description} onChange={(e) => setDescription(e.target.value)} />
        <button onClick={submit} disabled={loading || !title || !toAddress}
          className="w-full py-3 rounded-lg text-white font-medium text-sm disabled:opacity-50 btn-gradient">
          {loading ? "发布中..." : "发布订单"}
        </button>
      </div>
    </div>
  );
}

function ProfileView() {
  return (
    <div className="space-y-4">
      <div className="dark-card p-4 flex items-center gap-3">
        <div className="w-14 h-14 rounded-full flex items-center justify-center text-white text-xl" style={{ background: 'linear-gradient(135deg,#6366f1,#8b5cf6)' }}>
          👤
        </div>
        <div>
          <div className="font-semibold">访客用户</div>
          <div className="text-xs text-[#6b7280]">无需登录即可下单</div>
        </div>
      </div>
      <div className="dark-card p-4">
        <div className="text-xs text-[#6b7280] leading-relaxed">
          当前为访客模式，所有订单将匿名创建。如需管理历史订单，请使用注册账户。
        </div>
      </div>
      <Link href="/" className="block text-center text-xs text-[#6b7280] hover:text-[#9ca3af] transition">
        ← 返回平台入口
      </Link>
    </div>
  );
}
