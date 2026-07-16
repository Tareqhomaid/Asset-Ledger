import React from "react";
import {
  Search,
  Bell,
  Settings,
  Menu,
  ChevronDown,
  LayoutDashboard,
  FileText,
  Briefcase,
  Users,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  Download,
  Plus,
  MoreVertical,
  Building2,
  CheckCircle2,
  Clock,
  AlertCircle
} from "lucide-react";

export default function SapphireDashboard() {
  const colors = {
    bg: "#020817",
    cardBg: "#0c1525",
    cardBorder: "#1e2d45",
    headerBg: "#06101e",
    headerBorder: "#142035",
    primary: "#3b6ef0",
    secondaryAccent: "#60a5fa",
    textPrimary: "#f0f4fc",
    textSecondary: "#64748b",
    textMuted: "#2d4060",
    rowHover: "#0d1e38",
  };

  const navItems = [
    { name: "لوحة القيادة", active: true, icon: LayoutDashboard },
    { name: "المحافظ الائتمانية", active: false, icon: Briefcase },
    { name: "تحليل الشركات", active: false, icon: Building2 },
    { name: "التقارير الرقابية", active: false, icon: FileText },
    { name: "إدارة المخاطر", active: false, icon: Activity },
  ];

  const kpis = [
    {
      label: "إجمالي المحفظة الائتمانية",
      value: "14.2B",
      currency: "ريال",
      change: "+2.4%",
      trend: "up",
    },
    {
      label: "التسهيلات المعتمدة (الشهر)",
      value: "850M",
      currency: "ريال",
      change: "+12.1%",
      trend: "up",
    },
    {
      label: "متوسط تقييم المخاطر",
      value: "B+",
      currency: "",
      change: "مستقر",
      trend: "neutral",
    },
    {
      label: "القروض المتعثرة (NPL)",
      value: "1.24%",
      currency: "",
      change: "-0.05%",
      trend: "down", // For NPL, down is good, we'll style as green if needed, but keeping it standard here.
    },
  ];

  const tableData = [
    {
      id: "CR-9920",
      company: "شركة الرواد للتطوير العقاري",
      sector: "عقارات ومقاولات",
      facility: "120M",
      score: "85",
      risk: "منخفض",
      status: "مكتمل",
      date: "12 مايو 2024",
    },
    {
      id: "CR-9919",
      company: "مجموعة الصناعات المتقدمة",
      sector: "تصنيع وإنتاج",
      facility: "450M",
      score: "72",
      risk: "متوسط",
      status: "قيد التحليل",
      date: "11 مايو 2024",
    },
    {
      id: "CR-9918",
      company: "الشركة الوطنية للخدمات اللوجستية",
      sector: "نقل ولوجستيات",
      facility: "85M",
      score: "91",
      risk: "منخفض",
      status: "مكتمل",
      date: "10 مايو 2024",
    },
    {
      id: "CR-9917",
      company: "مؤسسة الأفق للتجارة والمقاولات",
      sector: "تجارة التجزئة",
      facility: "35M",
      score: "58",
      risk: "مرتفع",
      status: "يحتاج مراجعة",
      date: "09 مايو 2024",
    },
    {
      id: "CR-9916",
      company: "شركة الرعاية الصحية المتكاملة",
      sector: "رعاية صحية",
      facility: "210M",
      score: "88",
      risk: "منخفض",
      status: "مكتمل",
      date: "08 مايو 2024",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: colors.bg,
        color: colors.textPrimary,
        fontFamily: "'Tajawal', sans-serif",
        direction: "rtl",
      }}
    >
      {/* Header */}
      <header
        style={{
          height: "60px",
          backgroundColor: colors.headerBg,
          borderBottom: `1px solid ${colors.headerBorder}`,
          position: "sticky",
          top: 0,
          zIndex: 50,
        }}
      >
        {/* Decorative sapphire line at bottom of header */}
        <div
          style={{
            position: "absolute",
            bottom: -1,
            left: 0,
            right: 0,
            height: "1px",
            backgroundColor: "#3b6ef020",
          }}
        />

        <div className="h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
              <div
                style={{
                  width: "32px",
                  height: "32px",
                  background: "linear-gradient(135deg, #3b6ef0, #2952c8)",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 2px 10px rgba(59, 110, 240, 0.3)",
                }}
              >
                <Building2 size={18} color="#fff" />
              </div>
              <span
                style={{
                  fontSize: "1.125rem",
                  fontWeight: 700,
                  letterSpacing: "-0.02em",
                }}
              >
                المؤسسي<span style={{ color: colors.primary }}>برو</span>
              </span>
            </div>

            <nav className="hidden lg:flex items-center gap-2">
              {navItems.map((item, index) => (
                <button
                  key={index}
                  className="flex items-center gap-2 px-4 py-2 transition-all"
                  style={{
                    borderRadius: "20px", // Pill style
                    backgroundColor: item.active ? "#3b6ef015" : "transparent",
                    border: item.active
                      ? "1px solid #3b6ef030"
                      : "1px solid transparent",
                    color: item.active ? colors.textPrimary : colors.textSecondary,
                    fontSize: "0.875rem",
                    fontWeight: item.active ? 600 : 500,
                  }}
                >
                  <item.icon size={16} />
                  {item.name}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search
                size={16}
                style={{ color: colors.textSecondary }}
                className="absolute right-3 top-1/2 -translate-y-1/2"
              />
              <input
                type="text"
                placeholder="بحث برقم السجل التجاري..."
                style={{
                  backgroundColor: "#0a1324",
                  border: `1px solid ${colors.cardBorder}`,
                  borderRadius: "20px",
                  padding: "6px 36px 6px 16px",
                  color: colors.textPrimary,
                  fontSize: "0.875rem",
                  width: "240px",
                  outline: "none",
                }}
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                className="p-2 rounded-full transition-colors relative"
                style={{ color: colors.textSecondary }}
              >
                <Bell size={20} />
                <span
                  style={{
                    position: "absolute",
                    top: "6px",
                    right: "8px",
                    width: "8px",
                    height: "8px",
                    backgroundColor: "#ef4444",
                    borderRadius: "50%",
                    border: `2px solid ${colors.headerBg}`,
                  }}
                />
              </button>
              <button
                className="p-2 rounded-full transition-colors"
                style={{ color: colors.textSecondary }}
              >
                <Settings size={20} />
              </button>
              
              <div
                style={{
                  width: "1px",
                  height: "24px",
                  backgroundColor: colors.cardBorder,
                  margin: "0 8px",
                }}
              />

              <div className="flex items-center gap-2 cursor-pointer pl-2">
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    backgroundColor: "#1e3a8a",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    color: "#93c5fd",
                    border: `1px solid ${colors.primary}`,
                  }}
                >
                  FA
                </div>
                <div className="hidden sm:block text-right">
                  <div style={{ fontSize: "0.875rem", fontWeight: 600 }}>
                    فهد العبدالله
                  </div>
                  <div
                    style={{
                      fontSize: "0.75rem",
                      color: colors.textSecondary,
                    }}
                  >
                    مدير ائتمان
                  </div>
                </div>
                <ChevronDown size={16} style={{ color: colors.textSecondary }} />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6 max-w-7xl mx-auto space-y-6">
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1
              style={{
                fontSize: "1.5rem",
                fontWeight: 700,
                color: colors.textPrimary,
                marginBottom: "4px",
              }}
            >
              نظرة عامة على المحفظة
            </h1>
            <p style={{ fontSize: "0.875rem", color: colors.textSecondary }}>
              ملخص الأداء والمخاطر لقطاع الشركات الكبرى
            </p>
          </div>

          <div className="flex gap-3">
            <button
              className="flex items-center gap-2 px-4 py-2 transition-colors"
              style={{
                backgroundColor: colors.cardBg,
                border: `1px solid ${colors.cardBorder}`,
                borderRadius: "8px",
                color: colors.textPrimary,
                fontSize: "0.875rem",
                fontWeight: 500,
              }}
            >
              <Download size={16} />
              تصدير التقرير
            </button>
            <button
              className="flex items-center gap-2 px-4 py-2 transition-opacity hover:opacity-90"
              style={{
                background: "linear-gradient(135deg, #3b6ef0, #2952c8)",
                border: "none",
                borderRadius: "8px",
                color: "#fff",
                fontSize: "0.875rem",
                fontWeight: 600,
                boxShadow: "0 2px 10px rgba(59, 110, 240, 0.2)",
              }}
            >
              <Plus size={16} />
              تحليل جديد
            </button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {kpis.map((kpi, idx) => (
            <div
              key={idx}
              style={{
                background: "linear-gradient(180deg, #0f1e38 0%, #0c1525 100%)",
                border: `1px solid ${colors.cardBorder}`,
                borderRight: `2px solid #3b6ef040`, // Right border accent in LTR, acts visually left in RTL when we use border-left, wait, the rule says "border-left: 2px solid #3b6ef040 on the card to appear on the right side in RTL"
                borderLeft: `2px solid #3b6ef040`, // Using borderLeft so it appears on the right in RTL direction.
                borderRadius: "10px",
                padding: "20px",
                position: "relative",
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  style={{
                    fontSize: "0.875rem",
                    color: colors.textSecondary,
                    fontWeight: 500,
                  }}
                >
                  {kpi.label}
                </div>
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    backgroundColor: "#3b6ef012",
                    border: "1px solid #3b6ef025",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {idx === 0 && <Briefcase size={16} color={colors.primary} />}
                  {idx === 1 && <FileText size={16} color={colors.primary} />}
                  {idx === 2 && <Activity size={16} color={colors.primary} />}
                  {idx === 3 && <AlertCircle size={16} color={colors.primary} />}
                </div>
              </div>

              <div className="flex items-baseline gap-2">
                <span
                  style={{
                    fontSize: "1.875rem",
                    fontWeight: 700,
                    color: colors.textPrimary,
                    letterSpacing: "-0.02em",
                  }}
                >
                  {kpi.value}
                </span>
                {kpi.currency && (
                  <span
                    style={{ fontSize: "0.875rem", color: colors.textSecondary }}
                  >
                    {kpi.currency}
                  </span>
                )}
              </div>

              <div className="mt-3 flex items-center gap-2">
                <div
                  className="flex items-center gap-1 px-1.5 py-0.5 rounded"
                  style={{
                    backgroundColor:
                      kpi.trend === "up" && idx !== 3
                        ? "#10b98112"
                        : kpi.trend === "down" && idx === 3
                        ? "#10b98112" // lower NPL is good
                        : kpi.trend === "down"
                        ? "#ef444412"
                        : "#f1f5f912",
                    color:
                      kpi.trend === "up" && idx !== 3
                        ? "#34d399"
                        : kpi.trend === "down" && idx === 3
                        ? "#34d399"
                        : kpi.trend === "down"
                        ? "#f87171"
                        : colors.textSecondary,
                    fontSize: "0.75rem",
                    fontWeight: 600,
                  }}
                >
                  {kpi.trend === "up" ? (
                    <ArrowUpRight size={12} />
                  ) : kpi.trend === "down" ? (
                    <ArrowDownRight size={12} />
                  ) : null}
                  <span dir="ltr">{kpi.change}</span>
                </div>
                <span
                  style={{ fontSize: "0.75rem", color: colors.textMuted }}
                >
                  مقارنة بالشهر السابق
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Main Table Area */}
        <div
          style={{
            background: "linear-gradient(180deg, #0f1e38 0%, #0c1525 100%)",
            border: `1px solid ${colors.cardBorder}`,
            borderRadius: "10px",
            overflow: "hidden",
          }}
        >
          {/* Table Header / Toolbar */}
          <div
            className="flex items-center justify-between p-5 border-b"
            style={{ borderColor: colors.cardBorder }}
          >
            <h2
              style={{
                fontSize: "1.125rem",
                fontWeight: 600,
                color: colors.textPrimary,
              }}
            >
              طلبات الائتمان النشطة
            </h2>
            <div className="flex gap-2">
              <div className="relative">
                <Search
                  size={14}
                  style={{ color: colors.textSecondary }}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                />
                <input
                  type="text"
                  placeholder="بحث في الطلبات..."
                  style={{
                    backgroundColor: colors.bg,
                    border: `1px solid ${colors.cardBorder}`,
                    borderRadius: "6px",
                    padding: "6px 32px 6px 12px",
                    color: colors.textPrimary,
                    fontSize: "0.8125rem",
                    width: "200px",
                    outline: "none",
                  }}
                />
              </div>
              <button
                className="flex items-center gap-2 px-3 py-1.5 transition-colors"
                style={{
                  backgroundColor: colors.bg,
                  border: `1px solid ${colors.cardBorder}`,
                  borderRadius: "6px",
                  color: colors.textSecondary,
                  fontSize: "0.8125rem",
                  fontWeight: 500,
                }}
              >
                <Filter size={14} />
                تصفية
              </button>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-right" style={{ borderCollapse: "collapse" }}>
              <thead>
                <tr
                  style={{
                    backgroundColor: "#060d18",
                    borderBottom: `1px solid ${colors.cardBorder}`,
                  }}
                >
                  <th className="py-3 px-5 font-medium" style={{ color: colors.textSecondary, fontSize: "0.75rem", width: "100px" }}>رقم الطلب</th>
                  <th className="py-3 px-5 font-medium" style={{ color: colors.textSecondary, fontSize: "0.75rem" }}>الشركة / القطاع</th>
                  <th className="py-3 px-5 font-medium" style={{ color: colors.textSecondary, fontSize: "0.75rem" }}>حجم التسهيل</th>
                  <th className="py-3 px-5 font-medium" style={{ color: colors.textSecondary, fontSize: "0.75rem", width: "100px", textAlign: "center" }}>التقييم</th>
                  <th className="py-3 px-5 font-medium" style={{ color: colors.textSecondary, fontSize: "0.75rem" }}>مستوى المخاطر</th>
                  <th className="py-3 px-5 font-medium" style={{ color: colors.textSecondary, fontSize: "0.75rem" }}>الحالة</th>
                  <th className="py-3 px-5 font-medium" style={{ color: colors.textSecondary, fontSize: "0.75rem" }}>تاريخ الطلب</th>
                  <th className="py-3 px-5 font-medium" style={{ color: colors.textSecondary, fontSize: "0.75rem", width: "50px" }}></th>
                </tr>
              </thead>
              <tbody>
                {tableData.map((row, idx) => (
                  <tr
                    key={row.id}
                    style={{
                      borderBottom: `1px solid #1e2d45`,
                      transition: "background-color 0.2s",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = colors.rowHover)}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
                  >
                    <td className="py-4 px-5">
                      <span
                        style={{
                          fontSize: "0.8125rem",
                          fontWeight: 600,
                          color: colors.primary,
                        }}
                      >
                        {row.id}
                      </span>
                    </td>
                    <td className="py-4 px-5">
                      <div
                        style={{
                          fontSize: "0.875rem",
                          fontWeight: 600,
                          color: colors.textPrimary,
                        }}
                      >
                        {row.company}
                      </div>
                      <div
                        style={{
                          fontSize: "0.75rem",
                          color: colors.textSecondary,
                          marginTop: "2px",
                        }}
                      >
                        {row.sector}
                      </div>
                    </td>
                    <td className="py-4 px-5">
                      <div
                        style={{
                          fontSize: "0.875rem",
                          fontWeight: 600,
                          color: colors.textPrimary,
                        }}
                      >
                        {row.facility}
                      </div>
                      <div
                        style={{
                          fontSize: "0.75rem",
                          color: colors.textSecondary,
                        }}
                      >
                        ريال سعودي
                      </div>
                    </td>
                    <td className="py-4 px-5 text-center">
                      <div className="flex justify-center">
                        <div
                          style={{
                            width: "36px",
                            height: "36px",
                            borderRadius: "50%",
                            border: `2px solid ${colors.primary}`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "0.875rem",
                            fontWeight: 700,
                            color: colors.textPrimary,
                            backgroundColor: "#3b6ef010",
                          }}
                        >
                          {row.score}
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-5">
                      <span
                        style={{
                          fontSize: "0.8125rem",
                          color:
                            row.risk === "منخفض"
                              ? "#34d399"
                              : row.risk === "متوسط"
                              ? "#fbbf24"
                              : "#f87171",
                        }}
                      >
                        {row.risk}
                      </span>
                    </td>
                    <td className="py-4 px-5">
                      <div
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                        style={{
                          backgroundColor:
                            row.status === "مكتمل"
                              ? "#10b98112"
                              : row.status === "قيد التحليل"
                              ? "#f59e0b12"
                              : "#ef444412",
                          border:
                            row.status === "مكتمل"
                              ? "1px solid #34d39930"
                              : row.status === "قيد التحليل"
                              ? "1px solid #fbbf2430"
                              : "1px solid #f8717130",
                        }}
                      >
                        {row.status === "مكتمل" && <CheckCircle2 size={12} color="#34d399" />}
                        {row.status === "قيد التحليل" && <Clock size={12} color="#fbbf24" />}
                        {row.status === "يحتاج مراجعة" && <AlertCircle size={12} color="#f87171" />}
                        <span
                          style={{
                            fontSize: "0.75rem",
                            fontWeight: 600,
                            color:
                              row.status === "مكتمل"
                                ? "#34d399"
                                : row.status === "قيد التحليل"
                                ? "#fbbf24"
                                : "#f87171",
                          }}
                        >
                          {row.status}
                        </span>
                      </div>
                    </td>
                    <td className="py-4 px-5">
                      <span
                        style={{
                          fontSize: "0.8125rem",
                          color: colors.textSecondary,
                        }}
                      >
                        {row.date}
                      </span>
                    </td>
                    <td className="py-4 px-5 text-left">
                      <button className="p-1 rounded hover:bg-white/5 transition-colors">
                        <MoreVertical size={16} style={{ color: colors.textSecondary }} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div
            className="flex items-center justify-between p-4 border-t"
            style={{ borderColor: colors.cardBorder, backgroundColor: "#060d18" }}
          >
            <div style={{ fontSize: "0.8125rem", color: colors.textSecondary }}>
              عرض 1 إلى 5 من إجمالي 42 طلب
            </div>
            <div className="flex gap-1">
              {[1, 2, 3, "...", 8].map((page, idx) => (
                <button
                  key={idx}
                  className="w-8 h-8 rounded flex items-center justify-center transition-colors"
                  style={{
                    backgroundColor: page === 1 ? colors.primary : "transparent",
                    color: page === 1 ? "#fff" : colors.textSecondary,
                    fontSize: "0.8125rem",
                    fontWeight: page === 1 ? 600 : 400,
                    cursor: typeof page === "number" ? "pointer" : "default",
                  }}
                >
                  {page}
                </button>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
