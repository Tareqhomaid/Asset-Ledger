import React from 'react';
import { 
  BarChart3, 
  Plus, 
  Search, 
  Bell, 
  ChevronDown, 
  TrendingUp, 
  TrendingDown, 
  MoreHorizontal,
  FileText,
  Activity,
  CheckCircle2,
  Clock,
  Briefcase
} from 'lucide-react';

export default function ChromaticGlass() {
  return (
    <div 
      dir="rtl"
      className="min-h-screen w-full relative overflow-hidden text-white selection:bg-violet-500/30 selection:text-violet-200"
      style={{ 
        fontFamily: "'Tajawal', sans-serif",
        backgroundColor: '#0f1729',
        backgroundImage: `
          radial-gradient(circle at 15% 40%, rgba(139,92,246,0.25) 0%, transparent 40%), 
          radial-gradient(circle at 85% 20%, rgba(244,114,182,0.2) 0%, transparent 35%), 
          radial-gradient(circle at 50% 80%, rgba(56,189,248,0.15) 0%, transparent 40%),
          radial-gradient(circle at 90% 90%, rgba(248,113,113,0.1) 0%, transparent 35%)
        `
      }}
    >
      <style dangerouslySetInnerHTML={{__html: `
        @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700&display=swap');
        
        .glass-panel {
          backdrop-filter: blur(24px) saturate(200%) hue-rotate(5deg);
          -webkit-backdrop-filter: blur(24px) saturate(200%) hue-rotate(5deg);
          box-shadow: 0 8px 40px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.15), inset 1px 0 0 rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
        }
        
        .text-gradient {
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .prism-glow {
          box-shadow: 0 0 20px rgba(139,92,246,0.5), inset 0 0 12px rgba(244,114,182,0.5);
        }
        
        .iridescent-border {
          position: relative;
          border-radius: inherit;
        }
        
        .iridescent-border::before {
          content: "";
          position: absolute;
          inset: -1px;
          border-radius: inherit;
          padding: 1px;
          background: linear-gradient(135deg, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 30%, rgba(139,92,246,0.3) 70%, rgba(56,189,248,0.4) 100%);
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          pointer-events: none;
        }
      `}} />

      {/* Decorative noise layer */}
      <div 
        className="absolute inset-0 opacity-[0.04] pointer-events-none mix-blend-overlay"
        style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}
      ></div>

      {/* Content wrapper */}
      <div className="relative z-10 container mx-auto px-6 py-8 max-w-[1400px]">
        
        {/* Header */}
        <header className="glass-panel rounded-[24px] p-4 mb-12 flex items-center justify-between" style={{ backgroundColor: 'rgba(139,92,246,0.08)' }}>
          <div className="flex items-center gap-10">
            <div className="flex items-center gap-3 group cursor-pointer pr-2">
              <div className="relative w-11 h-11 flex items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-pink-500 prism-glow transition-transform duration-300 group-hover:scale-105">
                <BarChart3 size={22} className="text-white drop-shadow-md" />
                <div className="absolute inset-0 rounded-2xl bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-l from-white via-violet-200 to-pink-200 text-gradient tracking-wide">
                LedgerIQ
              </span>
            </div>
            
            <nav className="hidden lg:flex items-center gap-2">
              {['الرئيسة', 'لوحة القيادة', 'المساعد الذكي', 'التقارير'].map((item, i) => (
                <button key={item} className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all ${i === 1 ? 'bg-white/10 text-white border border-white/15 shadow-[0_4px_20px_rgba(139,92,246,0.2)]' : 'text-white/60 hover:text-white hover:bg-white/5'}`}>
                  {item}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2 border-l border-white/10 pl-5">
              <button className="w-11 h-11 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 border border-white/5 text-white/70 hover:text-white transition-all shadow-sm">
                <Search size={18} />
              </button>
              <button className="relative w-11 h-11 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 border border-white/5 text-white/70 hover:text-white transition-all shadow-sm">
                <Bell size={18} />
                <span className="absolute top-2.5 right-3 w-2 h-2 rounded-full bg-pink-500 shadow-[0_0_10px_rgba(244,114,182,1)]"></span>
              </button>
            </div>
            
            <button className="h-11 px-6 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 flex items-center gap-2 text-sm font-bold transition-all shadow-[0_8px_25px_rgba(139,92,246,0.4)] border border-violet-400/30 hover:scale-[1.02] active:scale-95">
              <Plus size={18} />
              <span>تحليل جديد</span>
            </button>
            
            <div className="flex items-center gap-3 cursor-pointer pl-2 group bg-white/5 hover:bg-white/10 p-1.5 rounded-full pr-4 transition-colors border border-transparent hover:border-white/10">
              <div className="flex flex-col items-end">
                <span className="text-sm font-bold text-white group-hover:text-white transition-colors">أحمد محمد</span>
                <span className="text-xs text-white/50 font-medium">محلل مالي</span>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-sky-400 via-violet-500 to-pink-500 p-[2px] shadow-[0_0_15px_rgba(139,92,246,0.3)]">
                <div className="w-full h-full rounded-full bg-[#0f1729] flex items-center justify-center text-sm font-bold text-white">
                  أ.م
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Title */}
        <div className="mb-10 flex items-end justify-between">
          <div>
            <h1 className="text-4xl font-bold mb-3 flex items-center gap-4">
              لوحة القيادة
              <span className="inline-flex items-center justify-center h-8 px-4 rounded-full text-xs font-bold bg-violet-500/20 text-violet-200 border border-violet-500/30 backdrop-blur-md shadow-[0_0_15px_rgba(139,92,246,0.2)]">
                <span className="w-1.5 h-1.5 rounded-full bg-violet-400 ml-2 animate-pulse"></span>
                محدثة الآن
              </span>
            </h1>
            <p className="text-white/60 text-lg font-medium">نظرة عامة على التحليلات المالية وتقييمات الشركات</p>
          </div>
          
          <div className="glass-panel flex items-center gap-1.5 p-1.5 rounded-2xl bg-white/5" style={{ borderRadius: '16px' }}>
            <button className="px-5 py-2 rounded-xl bg-white/10 text-white text-sm font-bold shadow-md border border-white/10">هذا الشهر</button>
            <button className="px-5 py-2 rounded-xl hover:bg-white/5 text-white/60 hover:text-white/90 text-sm font-medium transition-colors">الربع السابق</button>
            <button className="px-5 py-2 rounded-xl hover:bg-white/5 text-white/60 hover:text-white/90 text-sm font-medium transition-colors">السنة الحالية</button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            { 
              title: "إجمالي التحليلات", 
              value: "1,248", 
              change: "+12.5%", 
              up: true,
              icon: FileText,
              color: "violet",
              bgTint: "rgba(139,92,246,0.06)",
              glowColor: "rgba(139,92,246,0.4)"
            },
            { 
              title: "متوسط التقييم المالي", 
              value: "86.4", 
              change: "+3.2", 
              up: true,
              icon: Activity,
              color: "sky",
              bgTint: "rgba(56,189,248,0.06)",
              glowColor: "rgba(56,189,248,0.4)"
            },
            { 
              title: "شركات في نطاق الخطر", 
              value: "14", 
              change: "-2", 
              up: true, // fewer is better
              icon: TrendingDown,
              color: "pink",
              bgTint: "rgba(244,114,182,0.06)",
              glowColor: "rgba(244,114,182,0.4)"
            },
            { 
              title: "الوقت المستغرق للتحليل", 
              value: "1.2 د", 
              change: "-0.4 د", 
              up: true, // faster is better
              icon: Clock,
              color: "amber",
              bgTint: "rgba(251,191,36,0.06)",
              glowColor: "rgba(251,191,36,0.4)"
            }
          ].map((stat, i) => (
            <div key={i} className={`glass-panel rounded-3xl p-7 relative group overflow-hidden`} style={{ backgroundColor: stat.bgTint }}>
              {/* Card ambient glow */}
              <div className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-30 transition-opacity duration-500 group-hover:opacity-50" style={{ backgroundColor: stat.glowColor, transform: 'translate(20%, -20%)' }}></div>
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg transition-transform duration-500 group-hover:scale-110`} style={{ backgroundColor: stat.bgTint, border: '1px solid rgba(255,255,255,0.12)' }}>
                    <stat.icon size={26} style={{ color: stat.color === 'violet' ? '#a78bfa' : stat.color === 'sky' ? '#7dd3fc' : stat.color === 'pink' ? '#f472b6' : '#fcd34d' }} />
                  </div>
                  <div className={`flex items-center gap-1.5 text-sm font-bold px-3 py-1.5 rounded-full ${stat.up ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.15)]' : 'bg-rose-500/15 text-rose-300 border border-rose-500/30 shadow-[0_0_15px_rgba(244,63,94,0.15)]'}`}>
                    {stat.up ? <TrendingUp size={14} strokeWidth={2.5} /> : <TrendingDown size={14} strokeWidth={2.5} />}
                    <span dir="ltr">{stat.change}</span>
                  </div>
                </div>
                
                <h3 className="text-white/60 font-medium mb-2 text-base">{stat.title}</h3>
                <div className="text-4xl font-extrabold tracking-tight text-white drop-shadow-sm">{stat.value}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Table Area */}
        <div className="glass-panel rounded-[32px] p-8 relative iridescent-border" style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold flex items-center gap-3">
              <span className="w-1.5 h-7 rounded-full bg-gradient-to-b from-violet-400 to-pink-500 block shadow-[0_0_10px_rgba(139,92,246,0.5)]"></span>
              أحدث التحليلات
            </h2>
            <button className="text-sm font-bold text-violet-200 hover:text-white bg-violet-500/15 hover:bg-violet-500/25 px-5 py-2.5 rounded-xl transition-colors border border-violet-500/30 shadow-[0_0_15px_rgba(139,92,246,0.1)]">
              عرض الكل
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="pb-5 px-4 text-white/50 font-semibold text-sm w-[30%]">اسم الشركة</th>
                  <th className="pb-5 px-4 text-white/50 font-semibold text-sm">الفترة المالية</th>
                  <th className="pb-5 px-4 text-white/50 font-semibold text-sm">الدرجة الموزونة</th>
                  <th className="pb-5 px-4 text-white/50 font-semibold text-sm">الحالة</th>
                  <th className="pb-5 px-4 text-white/50 font-semibold text-sm">تاريخ الرفع</th>
                  <th className="pb-5 px-4 text-white/50 font-semibold text-sm w-12"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {[
                  { name: "مجموعة العليان القابضة", type: "تجارة التجزئة", period: "الربع الثالث 2023", score: 92, status: "مكتمل", date: "اليوم، 10:30 ص", statusColor: "emerald", scoreColor: "violet" },
                  { name: "شركة الأفق للتقنية", type: "تقنية المعلومات", period: "الربع الثالث 2023", score: 78, status: "قيد المراجعة", date: "أمس، 02:15 م", statusColor: "sky", scoreColor: "sky" },
                  { name: "مصانع النور للصناعات", type: "التصنيع والإنتاج", period: "النصف الأول 2023", score: 45, status: "مخاطر عالية", date: "12 أكتوبر 2023", statusColor: "rose", scoreColor: "rose" },
                  { name: "الشركة السعودية للاستثمار", type: "خدمات مالية", period: "الربع الثاني 2023", score: 88, status: "مكتمل", date: "05 أكتوبر 2023", statusColor: "emerald", scoreColor: "violet" },
                  { name: "مؤسسة الرواد للمقاولات", type: "بناء وتشييد", period: "الربع الأول 2023", score: 62, status: "بحاجة لمعلومات", date: "01 أكتوبر 2023", statusColor: "amber", scoreColor: "amber" }
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-white/[0.03] transition-colors group cursor-pointer">
                    <td className="py-5 px-4">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center font-bold text-white/90 border border-white/10 shadow-inner group-hover:border-white/20 transition-colors">
                          <Briefcase size={20} className="text-white/60" />
                        </div>
                        <div>
                          <div className="font-bold text-white group-hover:text-violet-200 transition-colors">{row.name}</div>
                          <div className="text-sm text-white/50 mt-0.5">{row.type}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-5 px-4 text-white/70 font-medium">{row.period}</td>
                    <td className="py-5 px-4">
                      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-2xl font-bold text-lg shadow-[0_0_15px_rgba(0,0,0,0)] group-hover:shadow-[0_0_20px_var(--glow)] transition-all duration-300`} style={{ 
                        '--glow': row.scoreColor === 'violet' ? 'rgba(139,92,246,0.5)' : row.scoreColor === 'rose' ? 'rgba(244,63,94,0.5)' : row.scoreColor === 'sky' ? 'rgba(56,189,248,0.5)' : 'rgba(251,191,36,0.5)',
                        backgroundColor: row.scoreColor === 'violet' ? 'rgba(139,92,246,0.15)' : row.scoreColor === 'rose' ? 'rgba(244,63,94,0.15)' : row.scoreColor === 'sky' ? 'rgba(56,189,248,0.15)' : 'rgba(251,191,36,0.15)',
                        color: row.scoreColor === 'violet' ? '#c4b5fd' : row.scoreColor === 'rose' ? '#fda4af' : row.scoreColor === 'sky' ? '#bae6fd' : '#fde68a',
                        border: `1px solid ${row.scoreColor === 'violet' ? 'rgba(139,92,246,0.4)' : row.scoreColor === 'rose' ? 'rgba(244,63,94,0.4)' : row.scoreColor === 'sky' ? 'rgba(56,189,248,0.4)' : 'rgba(251,191,36,0.4)'}`
                      } as any}>
                        {row.score}
                      </div>
                    </td>
                    <td className="py-5 px-4">
                      <div className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold backdrop-blur-md`} style={{
                        backgroundColor: row.statusColor === 'emerald' ? 'rgba(16,185,129,0.1)' : row.statusColor === 'rose' ? 'rgba(244,63,94,0.1)' : row.statusColor === 'sky' ? 'rgba(56,189,248,0.1)' : 'rgba(251,191,36,0.1)',
                        color: row.statusColor === 'emerald' ? '#6ee7b7' : row.statusColor === 'rose' ? '#fda4af' : row.statusColor === 'sky' ? '#bae6fd' : '#fde68a',
                        border: `1px solid ${row.statusColor === 'emerald' ? 'rgba(16,185,129,0.2)' : row.statusColor === 'rose' ? 'rgba(244,63,94,0.2)' : row.statusColor === 'sky' ? 'rgba(56,189,248,0.2)' : 'rgba(251,191,36,0.2)'}`,
                        boxShadow: `0 0 10px ${row.statusColor === 'emerald' ? 'rgba(16,185,129,0.1)' : row.statusColor === 'rose' ? 'rgba(244,63,94,0.1)' : row.statusColor === 'sky' ? 'rgba(56,189,248,0.1)' : 'rgba(251,191,36,0.1)'}`
                      }}>
                        {row.status === 'مكتمل' && <CheckCircle2 size={16} />}
                        {row.status === 'قيد المراجعة' && <Clock size={16} />}
                        {row.status === 'مخاطر عالية' && <TrendingDown size={16} />}
                        {row.status === 'بحاجة لمعلومات' && <Activity size={16} />}
                        <span>{row.status}</span>
                      </div>
                    </td>
                    <td className="py-5 px-4 text-white/60 text-sm font-medium">{row.date}</td>
                    <td className="py-5 px-4 text-left">
                      <button className="p-2 rounded-xl hover:bg-white/10 text-white/50 hover:text-white transition-colors border border-transparent hover:border-white/10">
                        <MoreHorizontal size={20} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
      </div>
    </div>
  );
}
