import React from 'react';
import { BarChart3, Plus, Search, Bell, Settings, TrendingUp, CheckCircle2, Clock, AlertCircle } from 'lucide-react';

export default function FrostedLight() {
  const glassPanelStyle = {
    background: 'linear-gradient(135deg, rgba(255,255,255,0.13) 0%, rgba(255,255,255,0.08) 100%)',
    backdropFilter: 'blur(40px) saturate(160%) brightness(1.1)',
    WebkitBackdropFilter: 'blur(40px) saturate(160%) brightness(1.1)',
    borderTop: '1px solid rgba(255,255,255,0.18)',
    borderLeft: '1px solid rgba(255,255,255,0.18)',
    borderBottom: '1px solid rgba(255,255,255,0.06)',
    borderRight: '1px solid rgba(255,255,255,0.06)',
    boxShadow: '0 4px 24px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.18)',
  };

  const headerStyle = {
    ...glassPanelStyle,
    borderTop: '2px solid rgba(255,255,255,0.2)',
  };

  const kpiStyle = {
    ...glassPanelStyle,
    background: 'linear-gradient(135deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.08) 100%)',
    borderTop: '2px solid rgba(255,255,255,0.25)',
  };

  const badgeHighStyle = {
    background: 'rgba(56,189,248,0.15)',
    border: '1px solid rgba(56,189,248,0.3)',
    color: '#bae6fd',
    backdropFilter: 'blur(10px)',
  };

  const badgeLowStyle = {
    background: 'rgba(248,113,113,0.15)',
    border: '1px solid rgba(248,113,113,0.3)',
    color: '#fecaca',
    backdropFilter: 'blur(10px)',
  };

  return (
    <div 
      className="min-h-screen w-full text-slate-100 overflow-x-hidden" 
      dir="rtl"
      style={{
        fontFamily: "'Tajawal', sans-serif",
        background: 'radial-gradient(ellipse at 70% 0%, rgba(56,189,248,0.1) 0%, transparent 50%), radial-gradient(ellipse at 10% 90%, rgba(139,92,246,0.1) 0%, transparent 50%), #12203a',
      }}
    >
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700&display=swap');
        `}
      </style>

      {/* Navbar */}
      <nav className="sticky top-0 z-50 px-6 py-4" style={headerStyle}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-violet-500/20 border border-violet-400/30">
                <BarChart3 className="w-6 h-6 text-violet-400" />
              </div>
              <span className="text-xl font-bold tracking-wide">LedgerIQ</span>
            </div>
            
            <div className="hidden md:flex items-center gap-1">
              {['الرئيسة', 'لوحة القيادة', 'المساعد الذكي'].map((item, i) => (
                <button key={i} className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${i === 1 ? 'bg-white/10 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]' : 'text-slate-300 hover:text-white hover:bg-white/5'}`}>
                  {item}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-3">
              <button className="p-2 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button className="p-2 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition-colors relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-pink-500 rounded-full"></span>
              </button>
              <button className="p-2 rounded-full hover:bg-white/10 text-slate-300 hover:text-white transition-colors">
                <Settings className="w-5 h-5" />
              </button>
            </div>
            
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl font-medium shadow-lg transition-all hover:scale-105" 
              style={{
                background: 'linear-gradient(135deg, #8b5cf6 0%, #6d28d9 100%)',
                boxShadow: '0 4px 15px rgba(139,92,246,0.3), inset 0 1px 0 rgba(255,255,255,0.3)'
              }}>
              <Plus className="w-4 h-4" />
              <span>تحليل جديد</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        
        {/* Header Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2 text-white drop-shadow-sm">لوحة القيادة</h1>
          <p className="text-slate-400">نظرة عامة على تحليلاتك المالية وأداء الشركات.</p>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'إجمالي التحليلات', value: '24', icon: <BarChart3 className="w-5 h-5 text-sky-400" />, trend: '+3 هذا الشهر' },
            { label: 'متوسط درجة الجودة', value: '86%', icon: <TrendingUp className="w-5 h-5 text-violet-400" />, trend: '+2.4% تحسن' },
            { label: 'شركات تحت المراقبة', value: '8', icon: <AlertCircle className="w-5 h-5 text-pink-400" />, trend: '2 تحتاج تحديث' },
            { label: 'تقارير مكتملة', value: '18', icon: <CheckCircle2 className="w-5 h-5 text-teal-400" />, trend: 'جاهزة للتحميل' },
          ].map((kpi, i) => (
            <div key={i} className="p-5 rounded-2xl relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300" style={kpiStyle}>
              {/* Shine effect */}
              <div className="absolute top-0 left-[-100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-[-45deg] group-hover:left-[200%] transition-all duration-1000"></div>
              
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 rounded-xl bg-white/5 border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                  {kpi.icon}
                </div>
              </div>
              <h3 className="text-slate-300 text-sm font-medium mb-1">{kpi.label}</h3>
              <div className="text-3xl font-bold text-white mb-2">{kpi.value}</div>
              <div className="text-xs text-slate-400 font-medium">{kpi.trend}</div>
            </div>
          ))}
        </div>

        {/* Table Section */}
        <div className="rounded-3xl p-1 overflow-hidden" style={glassPanelStyle}>
          <div className="p-6 border-b border-white/10 flex justify-between items-center">
            <h2 className="text-xl font-bold text-white">أحدث التحليلات</h2>
            <button className="text-sm text-sky-400 hover:text-sky-300 font-medium px-3 py-1.5 rounded-lg hover:bg-sky-400/10 transition-colors">
              عرض الكل
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-right">
              <thead>
                <tr className="text-slate-400 text-sm border-b border-white/10">
                  <th className="font-medium py-4 px-6">الشركة</th>
                  <th className="font-medium py-4 px-6">الفترة</th>
                  <th className="font-medium py-4 px-6">الدرجة</th>
                  <th className="font-medium py-4 px-6">الحالة</th>
                  <th className="font-medium py-4 px-6">تاريخ الرفع</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  { name: 'شركة المراعي', period: 'الربع الثالث 2023', score: '92', status: 'مكتمل', date: '2023-11-15', high: true },
                  { name: 'سابك', period: 'الربع الثاني 2023', score: '88', status: 'مكتمل', date: '2023-08-20', high: true },
                  { name: 'شركة الاتصالات السعودية', period: 'الربع الثالث 2023', score: '95', status: 'قيد المراجعة', date: '2023-11-10', high: true },
                  { name: 'جرير للتسويق', period: 'الربع الأول 2023', score: '64', status: 'يحتاج انتباه', date: '2023-05-12', high: false },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/[0.03] transition-colors last:border-0">
                    <td className="py-4 px-6 font-medium text-white">{row.name}</td>
                    <td className="py-4 px-6 text-slate-300">{row.period}</td>
                    <td className="py-4 px-6">
                      <span className="px-2.5 py-1 rounded-lg text-xs font-bold" style={row.high ? badgeHighStyle : badgeLowStyle}>
                        {row.score}/100
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-2">
                        {row.status === 'مكتمل' ? (
                          <><div className="w-2 h-2 rounded-full bg-teal-400 shadow-[0_0_8px_rgba(45,212,191,0.6)]"></div><span className="text-slate-300">{row.status}</span></>
                        ) : row.status === 'قيد المراجعة' ? (
                          <><div className="w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.6)]"></div><span className="text-slate-300">{row.status}</span></>
                        ) : (
                          <><div className="w-2 h-2 rounded-full bg-pink-400 shadow-[0_0_8px_rgba(244,114,182,0.6)]"></div><span className="text-slate-300">{row.status}</span></>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-slate-400 flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5" />
                      {row.date}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
