import React from 'react';
import {
  BarChart3, Plus, TrendingUp, Activity, Award, Clock,
  Search, Bell, MoreVertical, CheckCircle2, AlertCircle
} from 'lucide-react';

const stats = [
  { label: "إجمالي التحليلات", value: "24", icon: Activity, glow: "rgba(139,92,246,0.2)", iconColor: "#a78bfa", trend: "+12%", trendUp: true },
  { label: "متوسط درجة الصحة", value: "86", icon: Award, glow: "rgba(52,211,153,0.18)", iconColor: "#6ee7b7", trend: "+3.2", trendUp: true },
  { label: "قيد المراجعة", value: "3", icon: Clock, glow: "rgba(251,191,36,0.15)", iconColor: "#fcd34d", trend: "-1", trendUp: false },
  { label: "تنبيهات هامة", value: "2", icon: AlertCircle, glow: "rgba(251,113,133,0.18)", iconColor: "#fda4af", trend: "عاجل", trendUp: false },
];

const rows = [
  { name: "شركة التقنية الحديثة", period: "الربع الثالث 2023", score: 92, status: "مكتمل", date: "12 أكتوبر 2023", type: "green" },
  { name: "مؤسسة الأفق للتجارة", period: "الربع الثاني 2023", score: 78, status: "مكتمل", date: "05 سبتمبر 2023", type: "green" },
  { name: "مصنع رواد الصناعة", period: "الربع الثالث 2023", score: null, status: "قيد التحليل", date: "اليوم، 09:15 ص", type: "yellow" },
  { name: "شركة مجموعة الشرق", period: "النصف الأول 2023", score: 45, status: "يحتاج مراجعة", date: "28 أغسطس 2023", type: "red" },
];

const statusStyles: Record<string, React.CSSProperties> = {
  green: { background: "rgba(16,185,129,0.15)", border: "1px solid rgba(16,185,129,0.3)", color: "#a7f3d0" },
  yellow: { background: "rgba(245,158,11,0.15)", border: "1px solid rgba(245,158,11,0.3)", color: "#fde68a" },
  red: { background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)", color: "#fca5a5" },
};

export default function DarkGlass() {
  return (
    <>
      <style>{`
        .glass-panel {
          background: linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.03) 100%);
          backdrop-filter: blur(20px) saturate(180%);
          -webkit-backdrop-filter: blur(20px) saturate(180%);
          border: 1px solid rgba(255,255,255,0.08);
          box-shadow: inset 0 1px 0 rgba(139,92,246,0.15), 0 8px 32px rgba(0,0,0,0.4);
        }
        .glass-btn {
          background: linear-gradient(135deg, rgba(139,92,246,0.85) 0%, rgba(109,40,217,0.85) 100%);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(167,139,250,0.3);
          box-shadow: 0 4px 15px rgba(139,92,246,0.3), inset 0 1px 0 rgba(255,255,255,0.2);
        }
        .glass-row { border-bottom: 1px solid rgba(255,255,255,0.05); transition: background 0.15s; }
        .glass-row:hover { background: rgba(139,92,246,0.08); }
        .glass-input {
          background: rgba(0,0,0,0.2); border: 1px solid rgba(255,255,255,0.1);
          color: white; outline: none;
        }
        .glass-input:focus { border-color: rgba(139,92,246,0.5); box-shadow: 0 0 0 2px rgba(139,92,246,0.2); }
      `}</style>

      <div
        dir="rtl"
        className="min-h-screen w-full text-slate-200 relative overflow-hidden"
        style={{
          fontFamily: "'Tajawal', sans-serif",
          backgroundColor: '#0d1426',
          backgroundImage: `
            radial-gradient(ellipse at 20% 50%, rgba(139,92,246,0.15) 0%, transparent 60%),
            radial-gradient(ellipse at 80% 20%, rgba(244,114,182,0.1) 0%, transparent 50%),
            radial-gradient(ellipse at 50% 100%, rgba(56,189,248,0.08) 0%, transparent 50%)
          `,
        }}
      >
        {/* Background glows */}
        <div className="absolute top-[10%] right-[10%] w-[300px] h-[300px] rounded-full pointer-events-none" style={{ background: "rgba(139,92,246,0.12)", filter: "blur(100px)" }} />
        <div className="absolute bottom-[20%] left-[10%] w-[400px] h-[400px] rounded-full pointer-events-none" style={{ background: "rgba(244,114,182,0.08)", filter: "blur(120px)" }} />

        <div className="max-w-7xl mx-auto p-5 relative z-10">

          {/* Header */}
          <header className="glass-panel rounded-2xl p-4 mb-7 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/20" style={{ background: "linear-gradient(135deg,#7c3aed,#db2777)", boxShadow: "0 4px 15px rgba(139,92,246,0.3)" }}>
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <span className="text-2xl font-bold text-white tracking-tight">Ledger<span style={{ color: "#a78bfa" }}>IQ</span></span>
              </div>
              <nav className="hidden md:flex items-center gap-1 p-1 rounded-lg border border-white/5" style={{ background: "rgba(0,0,0,0.2)" }}>
                {["لوحة القيادة", "التحليلات", "المساعد الذكي"].map((item, i) => (
                  <a key={i} href="#" className="px-4 py-2 rounded-md text-sm transition-colors" style={i === 0 ? { background: "rgba(255,255,255,0.1)", color: "white", fontWeight: 600 } : { color: "#94a3b8" }}>{item}</a>
                ))}
              </nav>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative hidden md:block">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input type="text" placeholder="بحث..." className="glass-input rounded-lg py-2 pl-9 pr-4 text-sm w-56" />
              </div>
              <button className="relative p-2 rounded-full border border-transparent hover:border-white/10 transition-colors text-slate-300">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full border border-[#0d1426]" style={{ background: "#ec4899" }} />
              </button>
              <div className="w-9 h-9 rounded-full p-0.5" style={{ background: "linear-gradient(135deg,#7c3aed,#ec4899)" }}>
                <div className="w-full h-full rounded-full bg-[#0d1426] flex items-center justify-center overflow-hidden border border-white/10">
                  <img src="https://i.pravatar.cc/100?img=33" alt="" className="w-full h-full object-cover opacity-90" />
                </div>
              </div>
            </div>
          </header>

          {/* Page title */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
            <div>
              <p className="font-medium mb-1 flex items-center gap-2" style={{ color: "#a78bfa" }}>مرحباً بك مجدداً، أحمد 👋</p>
              <h2 className="text-3xl font-bold text-white mb-1">نظرة عامة على الأداء المالي</h2>
              <p className="text-slate-400 text-sm">آخر تحديث للبيانات: اليوم، 10:30 صباحاً</p>
            </div>
            <button className="glass-btn text-white px-6 py-3 rounded-xl font-medium flex items-center gap-2 text-sm">
              <Plus className="w-4 h-4" /> تحليل مالي جديد
            </button>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-7">
            {stats.map((s, i) => (
              <div key={i} className="glass-panel rounded-2xl p-5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-28 h-28 rounded-full -mr-8 -mt-8 pointer-events-none" style={{ background: `radial-gradient(circle, ${s.glow} 0%, transparent 70%)` }} />
                <div className="flex justify-between items-start mb-4 relative z-10">
                  <div className="p-2.5 rounded-xl border border-white/10" style={{ background: "rgba(255,255,255,0.05)", color: s.iconColor }}>
                    <s.icon className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-md border border-white/5 bg-white/5" style={{ color: s.trendUp ? "#6ee7b7" : "#fda4af" }}>
                    {s.trendUp && <TrendingUp className="w-3 h-3" />}
                    <span dir="ltr">{s.trend}</span>
                  </div>
                </div>
                <h3 className="text-3xl font-bold text-white mb-1 relative z-10">{s.value}</h3>
                <p className="text-slate-400 text-sm relative z-10">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Table */}
          <div className="glass-panel rounded-2xl overflow-hidden">
            <div className="p-5 border-b border-white/10 flex justify-between items-center" style={{ background: "rgba(0,0,0,0.1)" }}>
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <span className="w-1.5 h-5 rounded-full inline-block" style={{ background: "#7c3aed" }} />
                أحدث التحليلات
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse text-sm">
                <thead>
                  <tr className="text-slate-400 border-b border-white/10" style={{ background: "rgba(0,0,0,0.15)" }}>
                    {["الشركة", "الفترة", "الدرجة", "الحالة", "التاريخ", ""].map((h, i) => (
                      <th key={i} className="py-3.5 px-5 font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row, i) => (
                    <tr key={i} className="glass-row">
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-lg border border-white/10 flex items-center justify-center font-bold text-sm" style={{ background: "rgba(139,92,246,0.15)", color: "#a78bfa" }}>
                            {row.name[0]}
                          </div>
                          <span className="font-medium text-white">{row.name}</span>
                        </div>
                      </td>
                      <td className="py-4 px-5 text-slate-300">{row.period}</td>
                      <td className="py-4 px-5">
                        {row.score != null ? (
                          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full font-bold" style={{ background: "rgba(139,92,246,0.2)", border: "1px solid rgba(139,92,246,0.4)", color: "#ddd6fe" }}>
                            {row.score}
                          </span>
                        ) : <span className="text-slate-600">—</span>}
                      </td>
                      <td className="py-4 px-5">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium" style={statusStyles[row.type]}>
                          {row.type === "green" && <CheckCircle2 className="w-3 h-3" />}
                          {row.type === "yellow" && <Clock className="w-3 h-3" />}
                          {row.type === "red" && <AlertCircle className="w-3 h-3" />}
                          {row.status}
                        </span>
                      </td>
                      <td className="py-4 px-5 text-slate-400">{row.date}</td>
                      <td className="py-4 px-5">
                        <button className="p-1.5 rounded-lg transition-colors text-slate-500 hover:text-white hover:bg-white/10">
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="p-4 border-t border-white/10 flex items-center justify-between text-sm text-slate-400" style={{ background: "rgba(0,0,0,0.1)" }}>
              <p>عرض 1 إلى 4 من 24 تحليل</p>
              <div className="flex gap-1">
                {["›", "1", "2", "3", "‹"].map((p, i) => (
                  <button key={i} className="w-8 h-8 rounded flex items-center justify-center text-sm transition-colors" style={p === "1" ? { background: "#7c3aed", color: "white" } : { background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "#94a3b8" }}>{p}</button>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
