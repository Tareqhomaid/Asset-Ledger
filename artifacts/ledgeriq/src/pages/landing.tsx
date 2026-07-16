import { useState } from 'react';
import { Link } from 'wouter';
import { TrendingUp, BrainCircuit, ArrowLeft, Lock, Scale, Mail, Phone, MapPin, X } from 'lucide-react';
import { useLang } from '@/lib/language-context';

const t = {
  ar: {
    badge: 'الجيل الجديد من التحليل المالي',
    h1a: 'المحلل المالي الذكي',
    h1b: 'لشركتك',
    sub: 'ارفع بياناتك المالية بصيغة PDF أو Excel، وسيقوم LedgerIQ الخاص بنا بتحليلها وتقديم تقرير تنفيذي شامل لقوائمك المالية، مع توصيات دقيقة تحاكي عمل خبير مالي محترف.',
    cta: 'ابدأ التحليل الآن',
    ctaSecondary: 'استعراض لوحة القيادة',
    features: [
      { title: 'تحليل ذكي فوري', desc: 'قراءة دقيقة للبيانات المعقدة وتحويلها إلى رؤى قابلة للتنفيذ في ثوانٍ معدودة.' },
      { title: 'مؤشرات أداء مخصصة', desc: 'متابعة دقيقة للربحية، السيولة، الكفاءة، المخاطر مع رسوم بيانية توضيحية.' },
      { title: 'خصوصية وأمان تام', desc: 'بياناتك المالية مشفرة بأعلى المعايير، نتعامل مع أرقامك بجدية ومسؤولية كأنها أرقامنا.' },
      { title: 'دعم اتخاذ القرار', desc: 'توصيات استراتيجية مدعومة بالبيانات تساعدك على اتخاذ قرارات مالية واثقة وفي الوقت المناسب.' },
    ],
    contact: 'تواصل معنا',
    brandDesc: 'منصة ذكاء اصطناعي متخصصة في قراءة وتحليل القوائم المالية، وتحويل البيانات المعقدة إلى رؤى استراتيجية واضحة تدعم قرارات الإدارة وتساعد الشركات على فهم أدائها المالي بدقة واحترافية.',
    rights: '© 2026 LedgerIQ. جميع الحقوق محفوظة.',
    privacy: 'سياسة الخصوصية',
    terms: 'شروط الاستخدام',
    privacyTitle: 'سياسة الخصوصية',
    termsTitle: 'شروط الاستخدام',
  },
  en: {
    badge: 'The Next Generation of Financial Analysis',
    h1a: 'The Intelligent Financial',
    h1b: 'Analyst for Your Business',
    sub: 'Upload your financial data in PDF or Excel format, and LedgerIQ will analyze it and deliver a comprehensive executive report with precise recommendations — just like a seasoned financial expert.',
    cta: 'Start Analysis Now',
    ctaSecondary: 'View Dashboard',
    features: [
      { title: 'Instant AI Analysis', desc: 'Accurate reading of complex financial data and converting it into actionable insights in seconds.' },
      { title: 'Custom KPIs', desc: 'Precise tracking of profitability, liquidity, efficiency, and risk with visual charts.' },
      { title: 'Full Privacy & Security', desc: 'Your financial data is encrypted to the highest standards — we treat your numbers with the same care as our own.' },
      { title: 'Decision Support', desc: 'Data-driven strategic recommendations to help you make confident financial decisions at the right time.' },
    ],
    contact: 'Contact Us',
    brandDesc: 'An AI platform specialising in reading and analysing financial statements, transforming complex data into clear strategic insights that support management decisions and help businesses understand their financial performance.',
    rights: '© 2026 LedgerIQ. All rights reserved.',
    privacy: 'Privacy Policy',
    terms: 'Terms of Use',
    privacyTitle: 'Privacy Policy',
    termsTitle: 'Terms of Use',
  },
} as const;

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(6px)' }} />
      <div
        className="relative w-full max-w-xl max-h-[80vh] overflow-y-auto rounded-2xl p-8 flex flex-col gap-6"
        style={{ background: 'hsl(222,55%,10%)', border: '1px solid rgba(232,167,47,0.2)' }}
        onClick={e => e.stopPropagation()}
      >
        {/* top gold line */}
        <div className="absolute top-0 inset-x-0 h-[2px] rounded-t-2xl" style={{ background: 'linear-gradient(90deg, transparent, rgba(232,167,47,0.6), transparent)' }} />
        <div className="flex items-center justify-between">
          <h2 className="text-white font-bold text-xl">{title}</h2>
          <button onClick={onClose} className="text-white/40 hover:text-white/80 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="text-white/55 text-sm leading-8 flex flex-col gap-4">{children}</div>
      </div>
    </div>
  );
}

export default function Landing() {
  const [modal, setModal] = useState<'privacy' | 'terms' | null>(null);
  const { lang } = useLang();
  const tx = t[lang];
  const isEn = lang === 'en';
  return (
    <div className="flex flex-col items-center justify-center w-full pb-20 pt-16 md:pt-32 px-4">
      {/* Hero Section */}
      <div className="max-w-4xl w-full text-center space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-4"
          style={{
            background: 'rgba(232,167,47,0.08)',
            border: '1px solid rgba(232,167,47,0.4)',
            color: '#e8a72f',
            boxShadow: '0 0 18px rgba(232,167,47,0.35), 0 0 40px rgba(232,167,47,0.15)',
            animation: 'glow-pulse 2.5s ease-in-out infinite',
          }}
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: '#e8a72f' }}></span>
            <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: '#e8a72f' }}></span>
          </span>
          {tx.badge}
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight">
          {tx.h1a} {isEn && <br className="hidden md:block" />}
          {!isEn && <br className="hidden md:block" />}
          <span className="text-transparent bg-clip-text bg-gradient-to-l from-primary via-primary to-secondary">
            {tx.h1b}
          </span>
        </h1>
        
        <p className="text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
          {tx.sub}
        </p>
        
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/upload" className="w-full sm:w-auto px-8 py-4 bg-primary text-primary-foreground rounded-lg font-bold text-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2 shadow-[0_2px_16px_rgba(255,255,255,0.12)] hover:shadow-[0_2px_24px_rgba(255,255,255,0.18)]">
            {tx.cta} <ArrowLeft className="w-5 h-5 rtl:rotate-180" />
          </Link>
          <Link href="/dashboard" className="w-full sm:w-auto px-8 py-4 bg-white/5 text-white border border-white/10 rounded-lg font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center gap-2">
            {tx.ctaSecondary}
          </Link>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-5xl w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-32 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
        {[
          { Icon: BrainCircuit, accent: 'white', ...tx.features[0] },
          { Icon: TrendingUp,   accent: 'gold',  ...tx.features[1] },
          { Icon: Lock,         accent: 'white', ...tx.features[2] },
          { Icon: Scale,        accent: 'gold',  ...tx.features[3] },
        ].map(({ Icon, title, desc, accent }) => {
          const isGold = accent === 'gold';
          return (
            <div
              key={title}
              className="relative bg-card rounded-2xl p-8 group transition-all duration-300 overflow-hidden"
              style={{
                border: isGold ? '1px solid rgba(232,167,47,0.28)' : '1px solid rgba(255,255,255,0.07)',
              }}
            >
              {/* top accent line */}
              <div className="absolute top-0 inset-x-0 h-[2px] rounded-t-2xl transition-opacity duration-300"
                style={{
                  background: isGold
                    ? 'linear-gradient(90deg, transparent, rgba(232,167,47,0.7), transparent)'
                    : 'linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)',
                  opacity: 0.7,
                }}
              />

              {/* icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
                style={{
                  background: isGold ? 'rgba(232,167,47,0.1)' : 'rgba(255,255,255,0.07)',
                  border: isGold ? '1px solid rgba(232,167,47,0.25)' : '1px solid rgba(255,255,255,0.12)',
                }}
              >
                <Icon className="w-6 h-6" style={{ color: isGold ? '#e8a72f' : 'white' }} />
              </div>

              <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
              <p className="text-white/55 leading-relaxed text-[15px]">{desc}</p>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <footer className="w-full mt-32">
        {/* Gold divider */}
        <div className="max-w-5xl mx-auto px-6">
          <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, transparent, rgba(232,167,47,0.35), transparent)' }} />
        </div>

        {/* Main footer body */}
        <div className="max-w-5xl mx-auto px-6 py-16">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 rounded-2xl p-8"
            style={{
              background: 'rgba(255,255,255,0.015)',
              border: '1px solid rgba(232,167,47,0.07)',
              backdropFilter: 'blur(6px)',
            }}>

            {/* Brand block */}
            <div className="flex flex-col gap-5 max-w-xs">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'rgba(232,167,47,0.12)', border: '1px solid rgba(232,167,47,0.3)' }}>
                  <TrendingUp className="w-5 h-5" style={{ color: '#e8a72f' }} />
                </div>
                <span className="text-white font-bold text-xl tracking-wide">LedgerIQ</span>
              </div>
              <p className="text-white/40 text-sm leading-7">{tx.brandDesc}</p>
            </div>

            {/* Divider */}
            <div className="hidden md:block w-px self-stretch" style={{ background: 'rgba(232,167,47,0.12)' }} />

            {/* Contact items */}
            <div className="flex flex-col gap-4">
              <p className="text-white/25 text-xs uppercase tracking-widest mb-1">{tx.contact}</p>
              {[
                { Icon: Mail,   label: 'support@ledgeriq.ai' },
                { Icon: Phone,  label: '+966 11 000 0000' },
                { Icon: MapPin, label: 'الرياض، المملكة العربية السعودية' },
              ].map(({ Icon, label }) => (
                <div key={label} className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-200"
                    style={{ background: 'rgba(232,167,47,0.08)', border: '1px solid rgba(232,167,47,0.18)' }}>
                    <Icon className="w-3.5 h-3.5" style={{ color: '#e8a72f' }} />
                  </div>
                  <span className="text-white/45 text-sm group-hover:text-white/70 transition-colors duration-200">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="max-w-5xl mx-auto px-6">
          <div className="h-px w-full" style={{ background: 'rgba(255,255,255,0.05)' }} />
          <div className="py-6 flex flex-col items-center gap-2 text-xs">
            <span className="text-white/35" style={{ textShadow: '0 0 10px rgba(232,167,47,0.4)' }}>{tx.rights}</span>
            <div className="flex items-center gap-3">
              <button onClick={() => setModal('privacy')} className="text-white/35 hover:text-white/70 transition-colors cursor-pointer" style={{ textShadow: '0 0 10px rgba(232,167,47,0.4)' }}>{tx.privacy}</button>
              <button onClick={() => setModal('terms')} className="text-white/35 hover:text-white/70 transition-colors cursor-pointer" style={{ textShadow: '0 0 10px rgba(232,167,47,0.4)' }}>{tx.terms}</button>
            </div>
          </div>
        </div>
      </footer>

      {/* Privacy Policy Modal */}
      {modal === 'privacy' && (
        <Modal title={tx.privacyTitle} onClose={() => setModal(null)}>
          <p>نحن في LedgerIQ نُولي خصوصيتك أهمية قصوى. تصف هذه السياسة كيفية جمع بياناتك واستخدامها وحمايتها.</p>
          <div>
            <p className="text-white/75 font-semibold mb-1">١. البيانات التي نجمعها</p>
            <p>نجمع الملفات المالية التي ترفعها (PDF أو Excel) بهدف تحليلها وعرض النتائج لك فقط. لا نشارك هذه البيانات مع أي طرف ثالث.</p>
          </div>
          <div>
            <p className="text-white/75 font-semibold mb-1">٢. كيف نستخدم بياناتك</p>
            <p>تُستخدم البيانات حصراً لتوليد التحليل المالي والتقارير المعروضة داخل المنصة. لا يتم استخدامها لأغراض تسويقية أو تدريب النماذج.</p>
          </div>
          <div>
            <p className="text-white/75 font-semibold mb-1">٣. الأمان والتشفير</p>
            <p>جميع البيانات مشفرة أثناء النقل وعند التخزين باستخدام أحدث معايير التشفير. نطبق أفضل الممارسات الأمنية للحفاظ على سلامة معلوماتك.</p>
          </div>
          <div>
            <p className="text-white/75 font-semibold mb-1">٤. حقوقك</p>
            <p>يحق لك في أي وقت طلب حذف بياناتك أو الاطلاع عليها عبر التواصل معنا على support@ledgeriq.ai.</p>
          </div>
        </Modal>
      )}

      {/* Terms of Use Modal */}
      {modal === 'terms' && (
        <Modal title={tx.termsTitle} onClose={() => setModal(null)}>
          <p>باستخدامك منصة LedgerIQ فإنك توافق على الشروط والأحكام التالية. يُرجى قراءتها بعناية.</p>
          <div>
            <p className="text-white/75 font-semibold mb-1">١. طبيعة الخدمة</p>
            <p>LedgerIQ أداة مساعدة لتحليل البيانات المالية. لا تُعدّ مخرجاتها استشارة مالية أو قانونية رسمية، وتقع مسؤولية القرارات على المستخدم.</p>
          </div>
          <div>
            <p className="text-white/75 font-semibold mb-1">٢. الاستخدام المقبول</p>
            <p>يلتزم المستخدم برفع ملفات مالية صحيحة وقانونية. يُحظر استخدام المنصة لأغراض غير مشروعة أو لتضليل أطراف أخرى.</p>
          </div>
          <div>
            <p className="text-white/75 font-semibold mb-1">٣. الملكية الفكرية</p>
            <p>جميع التقارير والتحليلات المُولَّدة هي ملك للمستخدم. المنصة وتصميمها وخوارزمياتها هي ملك حصري لـ LedgerIQ.</p>
          </div>
          <div>
            <p className="text-white/75 font-semibold mb-1">٤. تعديل الشروط</p>
            <p>نحتفظ بحق تعديل هذه الشروط في أي وقت. يُعدّ استمرار استخدامك للمنصة بعد أي تعديل قبولاً ضمنياً للشروط المحدَّثة.</p>
          </div>
        </Modal>
      )}
    </div>
  );
}
