import React, { useState } from 'react';
import { Plus, Activity, Building, TrendingUp, AlertCircle, Search, Settings, ChevronRight, ChevronLeft, MoreHorizontal, Bell, User } from 'lucide-react';

const kpiData = [
  { label: 'الشركات المحللة', value: '142', icon: Building },
  { label: 'تحت المراجعة', value: '8', icon: AlertCircle },
  { label: 'متوسط الأداء المالي', value: '8.6', icon: TrendingUp },
  { label: 'نشاط النظام', value: '99%', icon: Activity },
];

const tableData = [
  { id: 1, company: 'أرامكو السعودية', period: 'الربع الثالث 2023', score: 9.4, status: 'مكتمل', date: '2023-11-15' },
  { id: 2, company: 'سابك', period: 'الربع الثالث 2023', score: 8.9, status: 'مكتمل', date: '2023-11-12' },
  { id: 3, company: 'البنك الأهلي السعودي', period: 'الربع الثاني 2023', score: null, status: 'قيد التحليل', date: '2023-11-18' },
  { id: 4, company: 'مصرف الراجحي', period: 'الربع الثاني 2023', score: 7.2, status: 'يحتاج مراجعة', date: '2023-11-10' },
  { id: 5, company: 'شركة الاتصالات السعودية (stc)', period: 'الربع الثالث 2023', score: 9.1, status: 'مكتمل', date: '2023-11-05' },
  { id: 6, company: 'معادن', period: 'الربع الثالث 2023', score: 6.8, status: 'يحتاج مراجعة', date: '2023-11-02' },
  { id: 7, company: 'كهرباء السعودية', period: 'الربع الأول 2023', score: 8.4, status: 'مكتمل', date: '2023-10-28' },
];

const getStatusBadge = (status: string) => {
  if (status === 'مكتمل') return { bg: '#00c27c14', text: '#4ade80', border: '#4ade8030' };
  if (status === 'قيد التحليل') return { bg: '#f59e0b14', text: '#fbbf24', border: '#fbbf2430' };
  return { bg: '#ef444414', text: '#f87171', border: '#f8717130' };
};

export default function Emerald() {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  
  return (
    <div dir="rtl" style={{ fontFamily: 'Tajawal, system-ui, sans-serif', backgroundColor: '#060f1e', color: '#e2eaf5', minHeight: '100vh', paddingBottom: '32px', boxSizing: 'border-box' }}>
      {/* Header */}
      <header style={{ backgroundColor: '#040c18', borderBottom: '1px solid #0e2040', height: '56px' }} className="flex items-center justify-between px-6 sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <div className="font-bold text-lg tracking-wide flex items-center gap-3">
            <div style={{ width: '24px', height: '24px', backgroundColor: '#00c27c' }} className="rounded-sm flex items-center justify-center">
              <Building size={14} color="#040c18" />
            </div>
            <span>المركز المالي</span>
            <div className="flex items-center gap-2 mr-4 px-2 py-1 rounded-sm" style={{ backgroundColor: '#00c27c12', border: '1px solid #00c27c30' }}>
              <div style={{ width: '6px', height: '6px', backgroundColor: '#00c27c', borderRadius: '50%' }} className="animate-pulse" />
              <span style={{ color: '#00c27c', fontSize: '11px', fontWeight: 'bold', letterSpacing: '1px' }}>LIVE</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search size={16} style={{ color: '#6b8aaa' }} className="absolute right-3 top-1/2 transform -translate-y-1/2" />
            <input 
              type="text"
              placeholder="بحث في النظام..."
              style={{ backgroundColor: '#0b1829', border: '1px solid #1a2f4a', color: '#e2eaf5', fontSize: '13px' }}
              className="pl-4 pr-9 py-1.5 rounded-sm focus:outline-none focus:border-[#00c27c] transition-colors w-64"
            />
          </div>
          <button style={{ color: '#6b8aaa' }} className="hover:text-[#e2eaf5] transition-colors">
            <Settings size={18} />
          </button>
          <button style={{ color: '#6b8aaa' }} className="hover:text-[#e2eaf5] transition-colors relative">
            <Bell size={18} />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full" style={{ backgroundColor: '#00c27c' }}></span>
          </button>
          <div style={{ width: '1px', height: '24px', backgroundColor: '#1a2f4a' }}></div>
          <button 
            style={{ backgroundColor: '#00c27c', color: '#040c18' }} 
            className="flex items-center gap-2 px-4 py-1.5 rounded-sm font-semibold text-sm hover:bg-[#00a86b] transition-colors"
          >
            <Plus size={16} />
            تحليل جديد
          </button>
          <div style={{ backgroundColor: '#0b1829', border: '1px solid #1a2f4a' }} className="w-8 h-8 rounded-sm flex items-center justify-center cursor-pointer">
            <User size={16} style={{ color: '#6b8aaa' }} />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 mt-6 mx-auto space-y-6">
        {/* KPIs */}
        <div className="grid grid-cols-4 gap-4">
          {kpiData.map((kpi, index) => (
            <div 
              key={index} 
              style={{ 
                backgroundColor: '#0b1829', 
                border: '1px solid #1a2f4a',
                borderRight: '3px solid #00c27c'
              }} 
              className="p-5 rounded-sm flex flex-col justify-between"
            >
              <div className="flex items-center justify-between mb-4">
                <span style={{ color: '#6b8aaa', fontSize: '13px', fontWeight: '500' }}>{kpi.label}</span>
                <div style={{ width: '28px', height: '28px', backgroundColor: '#00c27c08', border: '1px solid #1a3a2a' }} className="rounded-sm flex items-center justify-center">
                  <kpi.icon size={16} style={{ color: '#00c27c' }} />
                </div>
              </div>
              <div style={{ fontSize: '36px', fontWeight: '700', fontVariantNumeric: 'tabular-nums', lineHeight: '1' }}>
                {kpi.value}
              </div>
            </div>
          ))}
        </div>
        
        {/* Main Table Card */}
        <div style={{ backgroundColor: '#0b1829', border: '1px solid #1a2f4a' }} className="rounded-sm flex flex-col">
          <div style={{ borderBottom: '1px solid #1a2f4a' }} className="p-4 flex items-center justify-between">
            <h2 className="font-bold text-lg">التقارير المالية الأخيرة</h2>
            <button style={{ color: '#00c27c', fontSize: '13px' }} className="font-semibold flex items-center gap-1 hover:text-[#00a86b]">
              عرض الكل
              <ChevronLeft size={14} />
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-right">
              <thead>
                <tr style={{ backgroundColor: '#060f1e', borderBottom: '1px solid #1a2f4a', color: '#6b8aaa' }}>
                  <th className="font-medium py-3 px-4 w-1/4">الشركة</th>
                  <th className="font-medium py-3 px-4 w-1/5">الفترة</th>
                  <th className="font-medium py-3 px-4 w-1/6">الدرجة</th>
                  <th className="font-medium py-3 px-4 w-1/6">الحالة</th>
                  <th className="font-medium py-3 px-4 w-1/6">تاريخ الرفع</th>
                  <th className="font-medium py-3 px-4 w-16"></th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((row, index) => {
                  const badge = getStatusBadge(row.status);
                  const isHovered = hoveredRow === index;
                  
                  return (
                    <tr 
                      key={row.id}
                      onMouseEnter={() => setHoveredRow(index)}
                      onMouseLeave={() => setHoveredRow(null)}
                      style={{ 
                        backgroundColor: isHovered ? '#0e2438' : (index % 2 === 0 ? '#0b1829' : '#0d1e33'),
                        borderBottom: '1px solid #1a2f4a',
                        transition: 'background-color 0.15s ease'
                      }}
                    >
                      <td className="py-3 px-4 font-semibold">{row.company}</td>
                      <td className="py-3 px-4" style={{ color: '#6b8aaa' }}>{row.period}</td>
                      <td className="py-3 px-4">
                        {row.score ? (
                          <span style={{ 
                            fontVariantNumeric: 'tabular-nums', 
                            fontWeight: '600',
                            borderBottom: '2px solid #00c27c',
                            paddingBottom: '2px'
                          }}>
                            {row.score.toFixed(1)}
                          </span>
                        ) : (
                          <span style={{ color: '#3d5a7a' }}>--</span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <span 
                          style={{ 
                            backgroundColor: badge.bg, 
                            color: badge.text, 
                            border: `1px solid ${badge.border}`,
                            fontSize: '12px'
                          }} 
                          className="px-2 py-1 rounded-sm font-medium inline-block"
                        >
                          {row.status}
                        </span>
                      </td>
                      <td className="py-3 px-4" style={{ color: '#6b8aaa', fontVariantNumeric: 'tabular-nums' }}>
                        {row.date}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <button style={{ color: '#6b8aaa' }} className="hover:text-[#e2eaf5] p-1 transition-colors">
                          <MoreHorizontal size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          
          <div style={{ backgroundColor: '#060f1e' }} className="p-4 flex items-center justify-between text-sm">
            <span style={{ color: '#6b8aaa' }}>
              عرض <strong style={{ color: '#e2eaf5' }}>1</strong> إلى <strong style={{ color: '#e2eaf5' }}>7</strong> من أصل <strong style={{ color: '#e2eaf5' }}>142</strong>
            </span>
            <div className="flex gap-1">
              <button 
                style={{ backgroundColor: '#0b1829', border: '1px solid #1a2f4a', color: '#6b8aaa' }} 
                className="w-8 h-8 flex items-center justify-center rounded-sm hover:text-[#e2eaf5] hover:border-[#3d5a7a] transition-colors disabled:opacity-50"
              >
                <ChevronRight size={16} />
              </button>
              <button 
                style={{ backgroundColor: '#00c27c14', border: '1px solid #00c27c40', color: '#00c27c' }} 
                className="w-8 h-8 flex items-center justify-center rounded-sm font-medium"
              >
                1
              </button>
              <button 
                style={{ backgroundColor: '#0b1829', border: '1px solid #1a2f4a', color: '#e2eaf5' }} 
                className="w-8 h-8 flex items-center justify-center rounded-sm hover:border-[#3d5a7a] transition-colors"
              >
                2
              </button>
              <button 
                style={{ backgroundColor: '#0b1829', border: '1px solid #1a2f4a', color: '#e2eaf5' }} 
                className="w-8 h-8 flex items-center justify-center rounded-sm hover:border-[#3d5a7a] transition-colors"
              >
                3
              </button>
              <span className="w-8 h-8 flex items-center justify-center" style={{ color: '#6b8aaa' }}>...</span>
              <button 
                style={{ backgroundColor: '#0b1829', border: '1px solid #1a2f4a', color: '#6b8aaa' }} 
                className="w-8 h-8 flex items-center justify-center rounded-sm hover:text-[#e2eaf5] hover:border-[#3d5a7a] transition-colors"
              >
                <ChevronLeft size={16} />
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
