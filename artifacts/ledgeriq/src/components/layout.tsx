import React from 'react';
import { Link, useLocation } from 'wouter';
import { BarChart3, Upload, Home, Sparkles, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useLang } from '@/lib/language-context';
import { translations } from '@/lib/translations';

export function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const { lang, toggle } = useLang();
  const tx = translations[lang].nav;

  const navItems = [
    { href: '/',           label: tx.home,      icon: Home },
    { href: '/dashboard',  label: tx.dashboard, icon: BarChart3 },
    { href: '/assistant',  label: tx.assistant, icon: Sparkles },
  ];

  return (
    <div className="min-h-[100dvh] flex flex-col" style={{
      backgroundImage: `
        linear-gradient(rgba(232,167,47,0.09) 1px, transparent 1px),
        linear-gradient(90deg, rgba(232,167,47,0.09) 1px, transparent 1px)
      `,
      backgroundSize: '56px 56px',
    }}>
      <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/15 transition-all shadow-[0_0_12px_rgba(255,255,255,0.06)]">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="12" width="3" height="6" rx="1" fill="white" opacity="0.35"/>
                  <rect x="7" y="8" width="3" height="10" rx="1" fill="white" opacity="0.65"/>
                  <rect x="12" y="4" width="3" height="14" rx="1" fill="white"/>
                  <circle cx="17.5" cy="2.5" r="1.8" fill="#60a5fa"/>
                  <polyline points="3.5,13 8.5,9 13.5,5 17.5,2.5" stroke="#60a5fa" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                </svg>
              </div>
              <span className="font-bold text-xl tracking-tight" style={{ color: '#F6E7DC' }}>LedgerIQ</span>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2",
                    location === item.href
                      ? "bg-primary/10 text-primary border border-primary/20"
                      : "text-white/60 hover:bg-white/5 hover:text-white"
                  )}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {/* Language toggle */}
            <button
              onClick={toggle}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300"
              style={{
                background: 'rgba(232,167,47,0.07)',
                border: '1px solid rgba(232,167,47,0.25)',
                color: 'rgba(232,167,47,0.8)',
                boxShadow: '0 0 10px rgba(232,167,47,0.15), 0 0 22px rgba(232,167,47,0.07)',
                animation: 'glow-pulse 3s ease-in-out infinite',
              }}
            >
              <Globe className="w-3.5 h-3.5" />
              {lang === 'ar' ? 'EN' : 'AR'}
            </button>

            <Link href="/upload" className="bg-primary text-primary-foreground px-4 py-2 rounded-md text-sm font-bold flex items-center gap-2 hover:bg-primary/90 transition-colors shadow-[0_2px_12px_rgba(255,255,255,0.10)]">
              <Upload className="w-4 h-4" />
              {tx.newAnalysis}
            </Link>
          </div>
        </div>
      </header>
      
      <main className="flex-1 flex flex-col relative z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-background to-background -z-10 pointer-events-none" />
        {children}
      </main>
    </div>
  );
}
