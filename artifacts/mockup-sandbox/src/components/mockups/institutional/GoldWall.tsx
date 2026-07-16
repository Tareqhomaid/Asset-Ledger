import React from 'react';
import { 
  Building2, 
  TrendingUp, 
  Activity, 
  ShieldCheck, 
  Search, 
  Bell, 
  Settings, 
  ChevronDown,
  Filter,
  Download,
  MoreVertical
} from 'lucide-react';

const colors = {
  bgPage: '#0d0d0b',
  bgCard: '#161612',
  borderCard: '#2a2920',
  bgHeader: '#0a0a08',
  borderHeader: '#2a2516',
  accentPrimary: '#c9a227',
  accentLight: '#e8c547',
  textPrimary: '#ede8dc',
  textSecondary: '#7d7560',
  textMuted: '#4a4535',
  divider: '#221f16',
  
  badgeScoreBg: 'rgba(201, 162, 39, 0.094)', // #c9a22718
  badgeScoreBorder: 'rgba(201, 162, 39, 0.25)', // #c9a22740
  badgeScoreText: '#e8c547',
  
  badgeCompletedBg: 'rgba(34, 197, 94, 0.07)', // #22c55e12
  badgeCompletedText: '#86efac',
  badgeCompletedBorder: 'rgba(134, 239, 172, 0.145)', // #86efac25
  
  badgeProgressBg: 'rgba(245, 158, 11, 0.07)', // #f59e0b12
  badgeProgressText: '#fcd34d',
  badgeProgressBorder: 'rgba(252, 211, 77, 0.145)', // #fcd34d25
  
  badgeReviewBg: 'rgba(239, 68, 68, 0.07)', // #ef444412
  badgeReviewText: '#fca5a5',
  badgeReviewBorder: 'rgba(252, 165, 165, 0.145)', // #fca5a525
  
  avatarBg: 'rgba(201, 162, 39, 0.063)', // #c9a22710
  avatarBorder: 'rgba(201, 162, 39, 0.188)', // #c9a22730
};

const kpis = [
  { label: 'إجمالي المحافظ المدارة', value: '٨.٤ مليار', unit: 'ر.س', icon: Building2 },
  { label: 'متوسط العائد السنوي', value: '١٤.٢', unit: '٪', icon: TrendingUp },
  { label: 'التدفقات النقدية (الربع الحالي)', value: '١.٢ مليار', unit: 'ر.س', icon: Activity },
  { label: 'مؤشر تقييم المخاطر', value: 'مستقر', unit: '', icon: ShieldCheck },
];

const tableData = [
  { id: 1, name: 'صندوق الرائدة العقاري', initial: 'ر', type: 'عقارات', size: '٥٠٠ مليون ر.س', return: '١٢٪', score: 94, status: 'مكتمل' },
  { id: 2, name: 'شركة آفاق التقنية', initial: 'آ', type: 'ملكية خاصة', size: '١٢٠ مليون ر.س', return: '١٨٪', score: 88, status: 'قيد التحليل' },
  { id: 3, name: 'مشاريع البنية التحتية', initial: 'ب', type: 'بنية تحتية', size: '٨٥٠ مليون ر.س', return: '٩.٥٪', score: 92, status: 'مكتمل' },
  { id: 4, name: 'مجموعة الرعاية الصحية', initial: 'م', type: 'أسهم عامة', size: '٣٤٠ مليون ر.س', return: '١١.٢٪', score: 76, status: 'يحتاج مراجعة' },
  { id: 5, name: 'صندوق الاستدامة الأخضر', initial: 'س', type: 'طاقة متجددة', size: '٢١٠ مليون ر.س', return: '١٥.٤٪', score: 81, status: 'قيد التحليل' },
];

const GoldWall = () => {
  return (
    <div 
      className="min-h-screen w-full flex flex-col" 
      dir="rtl" 
      style={{ 
        backgroundColor: colors.bgPage, 
        color: colors.textPrimary,
        fontFamily: '"Tajawal", sans-serif'
      }}
    >
      {/* Header */}
      <header 
        className="flex items-center justify-between px-8"
        style={{ 
          height: '64px',
          backgroundColor: colors.bgHeader,
          borderBottom: `2px solid ${colors.borderHeader}`
        }}
      >
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="text-xl font-bold tracking-wide" style={{ color: colors.textPrimary }}>
              Ledger<span style={{ color: colors.accentPrimary }}>IQ</span>
            </div>
            {/* Thin gold line after logo */}
            <div style={{ width: '40px', height: '1px', backgroundColor: colors.accentPrimary, opacity: 0.5 }}></div>
          </div>
          
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#" style={{ color: colors.accentLight }}>الملخص التنفيذي</a>
            <a href="#" style={{ color: colors.textSecondary }} className="hover:text-white transition-colors">المحافظ الاستثمارية</a>
            <a href="#" style={{ color: colors.textSecondary }} className="hover:text-white transition-colors">التقارير المالية</a>
            <a href="#" style={{ color: colors.textSecondary }} className="hover:text-white transition-colors">إدارة المخاطر</a>
          </nav>
        </div>
        
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-4 border-l pl-5" style={{ borderColor: colors.divider }}>
            <button style={{ color: colors.textSecondary }} className="hover:text-white transition-colors">
              <Search size={18} />
            </button>
            <button style={{ color: colors.textSecondary }} className="hover:text-white transition-colors relative">
              <Bell size={18} />
              <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full" style={{ backgroundColor: colors.accentPrimary }}></span>
            </button>
            <button style={{ color: colors.textSecondary }} className="hover:text-white transition-colors">
              <Settings size={18} />
            </button>
          </div>
          <div className="flex items-center gap-3 cursor-pointer">
            <div 
              className="w-8 h-8 rounded-sm flex items-center justify-center font-bold text-sm"
              style={{ backgroundColor: colors.avatarBg, border: `1px solid ${colors.avatarBorder}`, color: colors.accentPrimary }}
            >
              ع
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-medium" style={{ color: colors.textPrimary }}>عبدالله السالم</span>
              <span className="text-xs" style={{ color: colors.textSecondary }}>مدير ثروات</span>
            </div>
            <ChevronDown size={14} style={{ color: colors.textSecondary }} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Page Title Area */}
          <div className="flex items-end justify-between">
            <div>
              <h1 className="text-2xl font-bold mb-2" style={{ color: colors.textPrimary }}>نظرة عامة على المحفظة</h1>
              <p className="text-sm" style={{ color: colors.textSecondary }}>آخر تحديث: اليوم، ٠٩:٣٠ صباحاً بتوقيت الرياض</p>
            </div>
            <div className="flex items-center gap-3">
              <button 
                className="flex items-center gap-2 px-4 py-2 text-sm rounded-sm transition-colors"
                style={{ 
                  backgroundColor: colors.bgCard, 
                  border: `1px solid ${colors.borderCard}`,
                  color: colors.textPrimary
                }}
              >
                <Download size={16} style={{ color: colors.textSecondary }} />
                <span>تصدير التقرير</span>
              </button>
            </div>
          </div>

          {/* KPIs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {kpis.map((kpi, index) => {
              const Icon = kpi.icon;
              return (
                <div 
                  key={index}
                  className="p-6 relative overflow-hidden"
                  style={{
                    backgroundColor: colors.bgCard,
                    border: `1px solid ${colors.borderCard}`,
                    borderTop: `2px solid ${colors.accentPrimary}`,
                    borderRadius: '4px'
                  }}
                >
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-sm font-medium" style={{ color: colors.textSecondary }}>
                      {kpi.label}
                    </span>
                    <Icon size={20} style={{ color: colors.accentPrimary, opacity: 0.8 }} />
                  </div>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-4xl font-bold tracking-tight" style={{ color: colors.textPrimary }}>
                      {kpi.value}
                    </span>
                    {kpi.unit && (
                      <span className="text-sm font-medium ml-1" style={{ color: colors.textSecondary }}>
                        {kpi.unit}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Table Card */}
          <div 
            className="rounded-sm"
            style={{
              backgroundColor: colors.bgCard,
              border: `1px solid ${colors.borderCard}`,
              borderRadius: '4px'
            }}
          >
            <div className="p-6 border-b flex items-center justify-between" style={{ borderColor: colors.borderCard }}>
              <h2 className="text-lg font-bold" style={{ color: colors.textPrimary }}>أداء الأصول الرئيسية</h2>
              <div className="flex items-center gap-3">
                <button 
                  className="flex items-center gap-2 px-3 py-1.5 text-xs rounded-sm"
                  style={{ backgroundColor: 'transparent', border: `1px solid ${colors.borderCard}`, color: colors.textSecondary }}
                >
                  <Filter size={14} />
                  <span>تصفية</span>
                </button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr>
                    <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider" style={{ color: colors.textSecondary, letterSpacing: '0.08em' }}>اسم الكيان</th>
                    <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider" style={{ color: colors.textSecondary, letterSpacing: '0.08em' }}>نوع الاستثمار</th>
                    <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider" style={{ color: colors.textSecondary, letterSpacing: '0.08em' }}>حجم الاستثمار</th>
                    <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider" style={{ color: colors.textSecondary, letterSpacing: '0.08em' }}>العائد المتوقع</th>
                    <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider" style={{ color: colors.textSecondary, letterSpacing: '0.08em' }}>تقييم الأداء</th>
                    <th className="py-4 px-6 font-medium text-xs uppercase tracking-wider" style={{ color: colors.textSecondary, letterSpacing: '0.08em' }}>الحالة</th>
                    <th className="py-4 px-6"></th>
                  </tr>
                </thead>
                <tbody>
                  {tableData.map((row, index) => {
                    
                    let statusBg, statusText, statusBorder;
                    if (row.status === 'مكتمل') {
                      statusBg = colors.badgeCompletedBg;
                      statusText = colors.badgeCompletedText;
                      statusBorder = colors.badgeCompletedBorder;
                    } else if (row.status === 'قيد التحليل') {
                      statusBg = colors.badgeProgressBg;
                      statusText = colors.badgeProgressText;
                      statusBorder = colors.badgeProgressBorder;
                    } else {
                      statusBg = colors.badgeReviewBg;
                      statusText = colors.badgeReviewText;
                      statusBorder = colors.badgeReviewBorder;
                    }

                    return (
                      <tr key={row.id} className="group" style={{ borderBottom: index !== tableData.length - 1 ? `1px solid ${colors.divider}` : 'none' }}>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-4">
                            <div 
                              className="w-10 h-10 rounded-sm flex items-center justify-center text-sm font-bold"
                              style={{ 
                                backgroundColor: colors.avatarBg, 
                                border: `1px solid ${colors.avatarBorder}`, 
                                color: colors.accentPrimary 
                              }}
                            >
                              {row.initial}
                            </div>
                            <span className="font-medium text-sm" style={{ color: colors.textPrimary }}>{row.name}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-sm" style={{ color: colors.textSecondary }}>{row.type}</td>
                        <td className="py-4 px-6 text-sm font-medium" style={{ color: colors.textPrimary }}>{row.size}</td>
                        <td className="py-4 px-6 text-sm" style={{ color: colors.textPrimary }}>{row.return}</td>
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            {/* Thin gold line to its right (RTL left visual) */}
                            <div style={{ width: '2px', height: '16px', backgroundColor: colors.accentPrimary, borderRadius: '2px' }}></div>
                            <span className="font-bold text-lg" style={{ color: colors.textPrimary }}>{row.score}</span>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <span 
                            className="inline-flex items-center px-2.5 py-1 rounded-sm text-xs font-medium"
                            style={{ 
                              backgroundColor: statusBg, 
                              color: statusText, 
                              border: `1px solid ${statusBorder}` 
                            }}
                          >
                            {row.status}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-left">
                          <button style={{ color: colors.textMuted }} className="hover:text-white transition-colors p-1">
                            <MoreVertical size={16} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
};

export default GoldWall;
