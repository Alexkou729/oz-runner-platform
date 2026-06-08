"use client";

import { useState, useCallback } from "react";
import { 
  Type, Image, Square, Layout, Columns, ArrowDown, ArrowUp, Trash2, Eye, 
  Code, Download, Sparkles, Move, ChevronLeft, Monitor, Smartphone, Tablet 
} from "lucide-react";
import Link from "next/link";

// 组件类型定义
interface CanvasComponent {
  id: string;
  type: string;
  props: Record<string, any>;
}

const COMPONENT_TEMPLATES: Record<string, { name: string; icon: React.ReactNode; defaultProps: Record<string, any> }> = {
  hero: {
    name: "Hero 区域",
    icon: <Layout size={18} />,
    defaultProps: {
      title: "OzRunner 跑腿平台",
      subtitle: "澳洲即时跑腿服务，一键下单，快速送达",
      badge: "✨ 全新上线",
      buttonText: "立即体验",
      buttonSecondary: "了解详情",
    },
  },
  features: {
    name: "特性卡片",
    icon: <Columns size={18} />,
    defaultProps: {
      items: [
        { icon: "⚡", title: "即时下单", desc: "4 种订单类型，一键发布" },
        { icon: "📱", title: "移动优先", desc: "完美适配手机端体验" },
        { icon: "🚀", title: "一键部署", desc: "源码出售，即刻上线" },
      ],
    },
  },
  cta: {
    name: "CTA 行动号召",
    icon: <Sparkles size={18} />,
    defaultProps: {
      title: "准备好上线了吗？",
      subtitle: "完整源码出售，含三端前端 + 后端 API + 数据库",
      buttonText: "联系购买",
      buttonSecondary: "查看演示",
    },
  },
  text: {
    name: "文本段落",
    icon: <Type size={18} />,
    defaultProps: {
      content: "在这里输入你的文本内容...",
      align: "left",
      size: "base",
    },
  },
  image: {
    name: "图片区域",
    icon: <Image size={18} />,
    defaultProps: {
      src: "",
      alt: "图片",
      caption: "",
    },
  },
  card: {
    name: "信息卡片",
    icon: <Square size={18} />,
    defaultProps: {
      title: "卡片标题",
      desc: "卡片描述内容...",
      icon: "🦘",
      button: "了解更多",
    },
  },
  stats: {
    name: "数据统计",
    icon: <Monitor size={18} />,
    defaultProps: {
      items: [
        { num: "3", label: "完整端" },
        { num: "5+", label: "订单类型" },
        { num: "100%", label: "源码交付" },
      ],
    },
  },
};

export default function EditorPage() {
  const [components, setComponents] = useState<CanvasComponent[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [exportCode, setExportCode] = useState(false);
  const [device, setDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");

  const selected = components.find((c) => c.id === selectedId);

  const addComponent = (type: string) => {
    const id = `${type}_${Date.now()}`;
    const template = COMPONENT_TEMPLATES[type];
    setComponents([...components, { id, type, props: { ...template.defaultProps } }]);
    setSelectedId(id);
  };

  const updateProp = (key: string, value: any) => {
    if (!selectedId) return;
    setComponents(
      components.map((c) =>
        c.id === selectedId ? { ...c, props: { ...c.props, [key]: value } } : c
      )
    );
  };

  const moveUp = (index: number) => {
    if (index <= 0) return;
    const newComp = [...components];
    [newComp[index - 1], newComp[index]] = [newComp[index], newComp[index - 1]];
    setComponents(newComp);
  };

  const moveDown = (index: number) => {
    if (index >= components.length - 1) return;
    const newComp = [...components];
    [newComp[index], newComp[index + 1]] = [newComp[index + 1], newComp[index]];
    setComponents(newComp);
  };

  const remove = (id: string) => {
    setComponents(components.filter((c) => c.id !== id));
    if (selectedId === id) setSelectedId(null);
  };

  const generateHTML = () => {
    let html = `<!DOCTYPE html>\n<html lang="zh-CN">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1.0">\n<title>Page</title>\n<style>\n*{margin:0;padding:0;box-sizing:border-box}\nbody{font-family:system-ui,-apple-system,sans-serif;background:#0a0a1a;color:#e8e8f0;line-height:1.6}\n.container{max-width:1200px;margin:0 auto;padding:0 24px}\n.gradient-text{background:linear-gradient(135deg,#e8e8f0 40%,#a5b4fc);-webkit-background-clip:text;-webkit-text-fill-color:transparent}\n.btn-primary{background:linear-gradient(135deg,#6366f1,#8b5cf6);color:#fff;padding:12px 28px;border-radius:8px;border:none;font-weight:600;cursor:pointer}\n.btn-secondary{background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.1);color:#e8e8f0;padding:12px 28px;border-radius:8px;cursor:pointer}\n.card{background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.06);border-radius:16px;padding:24px;transition:transform 0.3s}\n.card:hover{transform:translateY(-4px);border-color:rgba(99,102,241,0.4)}\n.badge{display:inline-block;background:rgba(99,102,241,0.12);border:1px solid rgba(99,102,241,0.3);color:#a5b4fc;font-size:12px;padding:4px 14px;border-radius:100px}\n.hero-glow{background:radial-gradient(ellipse 80% 50% at 50% -10%,rgba(99,102,241,0.15),transparent)}\n</style>\n</head>\n<body>\n`;
    
    components.forEach((c) => {
      html += renderComponentToHTML(c) + "\n";
    });
    
    html += `</body>\n</html>`;
    return html;
  };

  const renderComponentToHTML = (c: CanvasComponent) => {
    switch (c.type) {
      case "hero":
        return `<section class="hero-glow text-center py-24 px-6">\n<div class="container">\n<div class="badge mb-4">${c.props.badge}</div>\n<h1 class="text-4xl md:text-6xl font-extrabold mb-5 gradient-text">${c.props.title}</h1>\n<p class="text-lg text-gray-400 max-w-xl mx-auto mb-8">${c.props.subtitle}</p>\n<div style="display:flex;gap:16px;justify-content:center">\n<button class="btn-primary">${c.props.buttonText}</button>\n<button class="btn-secondary">${c.props.buttonSecondary}</button>\n</div>\n</div>\n</section>`;
      case "features":
        return `<section class="py-20 px-6">\n<div class="container">\n<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:24px">${c.props.items.map((i: any) => `<div class="card">\n<div style="font-size:32px;margin-bottom:12px">${i.icon}</div>\n<h3 style="font-size:17px;font-weight:600;margin-bottom:8px">${i.title}</h3>\n<p style="font-size:13px;color:#6b7280">${i.desc}</p>\n</div>`).join("")}</div>\n</div>\n</section>`;
      case "cta":
        return `<section style="text-align:center;padding:80px 24px;background:linear-gradient(135deg,rgba(99,102,241,0.08),rgba(139,92,246,0.08));border-top:1px solid rgba(99,102,241,0.15);border-bottom:1px solid rgba(99,102,241,0.15)">\n<div class="container">\n<h2 style="font-size:32px;font-weight:700;margin-bottom:12px">${c.props.title}</h2>\n<p style="color:#9ca3af;margin-bottom:32px">${c.props.subtitle}</p>\n<div style="display:flex;gap:16px;justify-content:center">\n<button class="btn-primary">${c.props.buttonText}</button>\n<button class="btn-secondary">${c.props.buttonSecondary}</button>\n</div>\n</div>\n</section>`;
      case "text":
        return `<section class="py-12 px-6">\n<div class="container" style="text-align:${c.props.align};font-size:${c.props.size === 'lg' ? '18px' : c.props.size === 'sm' ? '14px' : '16px'}">\n${c.props.content}\n</div>\n</section>`;
      case "image":
        return `<section class="py-12 px-6">\n<div class="container">\n<div style="background:linear-gradient(135deg,#1e1b4b,#312e81);border-radius:16px;height:300px;display:flex;align-items:center;justify-content:center">${c.props.src ? `<img src="${c.props.src}" alt="${c.props.alt}" style="width:100%;height:100%;object-fit:cover;border-radius:16px">` : `<span style="font-size:48px">🖼️</span>`}</div>\n${c.props.caption ? `<p style="text-align:center;margin-top:12px;font-size:13px;color:#6b7280">${c.props.caption}</p>` : ""}</div>\n</section>`;
      case "card":
        return `<section class="py-12 px-6">\n<div class="container">\n<div class="card" style="max-width:600px;margin:0 auto">\n<div style="font-size:32px;margin-bottom:16px">${c.props.icon}</div>\n<h3 style="font-size:20px;font-weight:700;margin-bottom:8px">${c.props.title}</h3>\n<p style="font-size:14px;color:#6b7280;margin-bottom:16px">${c.props.desc}</p>\n<button class="btn-primary" style="padding:8px 20px;font-size:13px">${c.props.button}</button>\n</div>\n</div>\n</section>`;
      case "stats":
        return `<section style="padding:48px 24px">\n<div class="container" style="display:flex;justify-content:center;gap:60px">${c.props.items.map((i: any) => `<div style="text-align:center">\n<div style="font-size:32px;font-weight:800;color:#818cf8">${i.num}</div>\n<div style="font-size:13px;color:#6b7280;margin-top:4px">${i.label}</div>\n</div>`).join("")}</div>\n</section>`;
      default:
        return "";
    }
  };

  const downloadHTML = () => {
    const html = generateHTML();
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "page.html";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#0a0a1a] text-[#e8e8f0] flex flex-col">
      {/* Header */}
      <div className="h-14 border-b border-white/5 flex items-center justify-between px-4 bg-[#0a0a1a]/95 backdrop-blur-xl sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-[#6b7280] hover:text-white transition">
            <ChevronLeft size={20} />
          </Link>
          <div className="w-7 h-7 rounded-lg flex items-center justify-center text-sm font-bold" style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }}>
            🦘
          </div>
          <span className="font-bold text-sm">OzRunner 页面编辑器</span>
          <span className="text-xs text-[#6b7280] ml-2 hidden md:inline">拖拽组件 · 实时预览 · 导出代码</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDevice("desktop")}
            className={`p-2 rounded-lg transition ${device === "desktop" ? "text-[#818cf8] bg-[rgba(99,102,241,0.1)]" : "text-[#6b7280] hover:text-white"}`}
          >
            <Monitor size={16} />
          </button>
          <button
            onClick={() => setDevice("tablet")}
            className={`p-2 rounded-lg transition ${device === "tablet" ? "text-[#818cf8] bg-[rgba(99,102,241,0.1)]" : "text-[#6b7280] hover:text-white"}`}
          >
            <Tablet size={16} />
          </button>
          <button
            onClick={() => setDevice("mobile")}
            className={`p-2 rounded-lg transition ${device === "mobile" ? "text-[#818cf8] bg-[rgba(99,102,241,0.1)]" : "text-[#6b7280] hover:text-white"}`}
          >
            <Smartphone size={16} />
          </button>
          <div className="w-px h-5 bg-white/10 mx-1" />
          <button
            onClick={() => setPreviewMode(!previewMode)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${previewMode ? "text-[#818cf8] bg-[rgba(99,102,241,0.1)]" : "text-[#6b7280] hover:text-white"}`}
          >
            <Eye size={14} /> {previewMode ? "编辑" : "预览"}
          </button>
          <button
            onClick={() => setExportCode(!exportCode)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#6b7280] hover:text-white transition"
          >
            <Code size={14} /> 导出
          </button>
          <button
            onClick={downloadHTML}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-white transition"
            style={{ background: "linear-gradient(135deg,#6366f1,#8b5cf6)" }}
          >
            <Download size={14} /> 下载
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Panel - Components */}
        {!previewMode && (
          <div className="w-60 border-r border-white/5 flex flex-col bg-[#0a0a1a]/95">
            <div className="p-3 border-b border-white/5">
              <div className="section-tag">COMPONENTS</div>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {Object.entries(COMPONENT_TEMPLATES).map(([key, template]) => (
                <button
                  key={key}
                  onClick={() => addComponent(key)}
                  className="w-full flex items-center gap-3 p-3 rounded-xl bg-[rgba(255,255,255,0.03)] border border-white/5 hover:border-[rgba(99,102,241,0.4)] hover:bg-[rgba(99,102,241,0.05)] transition text-left group"
                >
                  <div className="w-9 h-9 rounded-lg bg-[rgba(99,102,241,0.1)] text-[#a5b4fc] flex items-center justify-center group-hover:scale-110 transition">
                    {template.icon}
                  </div>
                  <div>
                    <div className="text-sm font-medium">{template.name}</div>
                    <div className="text-[10px] text-[#6b7280]">点击添加</div>
                  </div>
                  <Move size={12} className="text-[#6b7280] ml-auto opacity-0 group-hover:opacity-100 transition" />
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Center - Canvas */}
        <div className="flex-1 overflow-y-auto bg-[#0a0a1a]" style={{ backgroundImage: "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.03) 1px, transparent 0)", backgroundSize: "20px 20px" }}>
          <div className={`mx-auto transition-all duration-300 ${device === "mobile" ? "max-w-sm" : device === "tablet" ? "max-w-2xl" : "max-w-5xl"}`}>
            {components.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-[80vh] text-[#6b7280]">
                <div className="w-16 h-16 rounded-2xl bg-[rgba(255,255,255,0.03)] border border-white/5 flex items-center justify-center mb-4">
                  <Sparkles size={28} className="text-[#6366f1]" />
                </div>
                <p className="text-sm font-medium mb-1">开始构建页面</p>
                <p className="text-xs text-[#6b7280]">从左侧组件面板点击添加</p>
              </div>
            ) : (
              <div className="py-8 space-y-0">
                {components.map((c, index) => (
                  <div
                    key={c.id}
                    onClick={() => !previewMode && setSelectedId(c.id)}
                    className={`relative group ${!previewMode && selectedId === c.id ? "ring-2 ring-[#6366f1] ring-inset" : ""} ${!previewMode ? "cursor-pointer" : ""}`}
                  >
                    {!previewMode && (
                      <div className="absolute right-2 top-2 z-10 flex gap-1 opacity-0 group-hover:opacity-100 transition">
                        <button onClick={(e) => { e.stopPropagation(); moveUp(index); }} className="w-7 h-7 rounded-lg bg-[#0a0a1a]/90 border border-white/10 flex items-center justify-center text-[#6b7280] hover:text-white transition">
                          <ArrowUp size={12} />
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); moveDown(index); }} className="w-7 h-7 rounded-lg bg-[#0a0a1a]/90 border border-white/10 flex items-center justify-center text-[#6b7280] hover:text-white transition">
                          <ArrowDown size={12} />
                        </button>
                        <button onClick={(e) => { e.stopPropagation(); remove(c.id); }} className="w-7 h-7 rounded-lg bg-[#0a0a1a]/90 border border-red-500/30 flex items-center justify-center text-[#f87171] hover:bg-red-500/20 transition">
                          <Trash2 size={12} />
                        </button>
                      </div>
                    )}
                    <div className={`${!previewMode ? "pointer-events-none" : ""}`}>
                      <RenderComponent component={c} />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Properties */}
        {!previewMode && selected && (
          <div className="w-72 border-l border-white/5 flex flex-col bg-[#0a0a1a]/95">
            <div className="p-3 border-b border-white/5">
              <div className="section-tag">PROPERTIES</div>
              <div className="text-sm font-medium mt-1">{COMPONENT_TEMPLATES[selected.type]?.name}</div>
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-3">
              {Object.entries(selected.props).map(([key, value]) => (
                <div key={key}>
                  <label className="text-xs text-[#6b7280] mb-1 block capitalize">{key}</label>
                  {Array.isArray(value) ? (
                    <div className="space-y-2">
                      {value.map((item: any, i: number) => (
                        <div key={i} className="bg-[rgba(255,255,255,0.03)] border border-white/5 rounded-lg p-2 space-y-1">
                          {Object.entries(item).map(([k, v]) => (
                            <input
                              key={k}
                              className="dark-input text-xs py-1.5 px-2"
                              value={v as string}
                              onChange={(e) => {
                                const newItems = [...value];
                                newItems[i] = { ...item, [k]: e.target.value };
                                updateProp(key, newItems);
                              }}
                              placeholder={k}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <input
                      className="dark-input text-sm"
                      value={value as string}
                      onChange={(e) => updateProp(key, e.target.value)}
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Export Modal */}
      {exportCode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm" onClick={() => setExportCode(false)}>
          <div className="bg-[#0a0a1a] border border-white/10 rounded-2xl w-full max-w-3xl max-h-[80vh] flex flex-col m-4" onClick={(e) => e.stopPropagation()}>
            <div className="p-4 border-b border-white/5 flex items-center justify-between">
              <div className="font-semibold">导出 HTML</div>
              <button onClick={() => setExportCode(false)} className="text-[#6b7280] hover:text-white">
                <Trash2 size={16} />
              </button>
            </div>
            <div className="flex-1 overflow-auto p-4">
              <pre className="text-xs text-[#9ca3af] font-mono whitespace-pre-wrap break-all">{generateHTML()}</pre>
            </div>
            <div className="p-4 border-t border-white/5 flex gap-2">
              <button onClick={downloadHTML} className="flex-1 py-2 rounded-lg text-white font-medium text-sm btn-gradient">下载 HTML</button>
              <button onClick={() => setExportCode(false)} className="px-4 py-2 rounded-lg text-sm text-[#6b7280] hover:text-white transition">关闭</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function RenderComponent({ component }: { component: CanvasComponent }) {
  switch (component.type) {
    case "hero":
      return <HeroComponent {...component.props} />;
    case "features":
      return <FeaturesComponent {...component.props} />;
    case "cta":
      return <CTAComponent {...component.props} />;
    case "text":
      return <TextComponent {...component.props} />;
    case "image":
      return <ImageComponent {...component.props} />;
    case "card":
      return <CardComponent {...component.props} />;
    case "stats":
      return <StatsComponent {...component.props} />;
    default:
      return null;
  }
}

function HeroComponent({ title, subtitle, badge, buttonText, buttonSecondary }: any) {
  return (
    <section className="hero-glow text-center py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="badge mb-6">{badge}</div>
        <h1 className="text-4xl md:text-6xl font-extrabold mb-5 leading-tight gradient-text">{title}</h1>
        <p className="text-lg text-[#9ca3af] max-w-xl mx-auto mb-10 leading-relaxed">{subtitle}</p>
        <div className="flex gap-4 justify-center flex-wrap">
          <div className="btn-gradient px-7 py-3 rounded-lg text-base font-semibold">{buttonText}</div>
          <div className="btn-secondary px-7 py-3 rounded-lg text-base font-semibold">{buttonSecondary}</div>
        </div>
      </div>
    </section>
  );
}

function FeaturesComponent({ items }: any) {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center mb-14">
        <div className="section-tag mb-3">FEATURES</div>
        <h2 className="text-3xl font-bold mb-3">核心功能</h2>
        <p className="text-[#6b7280] text-base">为您的业务提供完整解决方案</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((item: any, i: number) => (
          <div key={i} className="dark-card p-7">
            <div className="text-3xl mb-3">{item.icon}</div>
            <h3 className="text-lg font-bold mb-2">{item.title}</h3>
            <p className="text-sm text-[#6b7280] leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function CTAComponent({ title, subtitle, buttonText, buttonSecondary }: any) {
  return (
    <section className="py-20 text-center" style={{ background: "linear-gradient(135deg,rgba(99,102,241,0.08),rgba(139,92,246,0.08))", borderTop: "1px solid rgba(99,102,241,0.15)", borderBottom: "1px solid rgba(99,102,241,0.15)" }}>
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold mb-3">{title}</h2>
        <p className="text-[#9ca3af] mb-8 max-w-md mx-auto">{subtitle}</p>
        <div className="flex gap-4 justify-center flex-wrap">
          <div className="btn-gradient px-7 py-3 rounded-lg text-base font-semibold">{buttonText}</div>
          <div className="btn-secondary px-7 py-3 rounded-lg text-base font-semibold">{buttonSecondary}</div>
        </div>
      </div>
    </section>
  );
}

function TextComponent({ content, align, size }: any) {
  const sizeClass = size === "lg" ? "text-lg" : size === "sm" ? "text-sm" : "text-base";
  return (
    <section className="max-w-4xl mx-auto px-6 py-12">
      <div className={`${sizeClass} leading-relaxed text-[#9ca3af]`} style={{ textAlign: align }}>
        {content}
      </div>
    </section>
  );
}

function ImageComponent({ src, alt, caption }: any) {
  return (
    <section className="max-w-4xl mx-auto px-6 py-12">
      <div className="bg-gradient-to-br from-[#1e1b4b] to-[#312e81] rounded-2xl h-72 flex items-center justify-center overflow-hidden">
        {src ? <img src={src} alt={alt} className="w-full h-full object-cover" /> : <span className="text-5xl">🖼️</span>}
      </div>
      {caption && <p className="text-center mt-3 text-xs text-[#6b7280]">{caption}</p>}
    </section>
  );
}

function CardComponent({ title, desc, icon, button }: any) {
  return (
    <section className="max-w-4xl mx-auto px-6 py-12">
      <div className="dark-card p-6 max-w-xl mx-auto">
        <div className="text-3xl mb-4">{icon}</div>
        <h3 className="text-xl font-bold mb-2">{title}</h3>
        <p className="text-sm text-[#6b7280] mb-4 leading-relaxed">{desc}</p>
        <div className="btn-gradient px-5 py-2 rounded-lg text-sm font-medium inline-block">{button}</div>
      </div>
    </section>
  );
}

function StatsComponent({ items }: any) {
  return (
    <section className="max-w-4xl mx-auto px-6 py-12">
      <div className="flex justify-center gap-16 flex-wrap">
        {items.map((item: any, i: number) => (
          <div key={i} className="text-center">
            <div className="text-3xl font-extrabold text-[#818cf8]">{item.num}</div>
            <div className="text-xs text-[#6b7280] mt-1">{item.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
