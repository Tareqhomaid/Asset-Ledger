import { Link } from 'wouter';
import { AlertCircle } from 'lucide-react';
import { useLang } from '@/lib/language-context';
import { translations } from '@/lib/translations';

export default function NotFound() {
  const { lang } = useLang();
  const tx = translations[lang].notFound;

  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center px-4 animate-in fade-in">
      <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6 border border-primary/20">
        <AlertCircle className="w-10 h-10 text-primary" />
      </div>
      <h1 className="text-4xl font-bold text-white mb-4">{tx.title}</h1>
      <p className="text-white/60 max-w-md mb-8">{tx.desc}</p>
      <Link href="/" className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors shadow-[0_2px_14px_rgba(255,255,255,0.10)]">
        {tx.back}
      </Link>
    </div>
  );
}
