import { useRoute } from 'wouter';
import { format } from 'date-fns';
import { ar, enUS } from 'date-fns/locale';
import { 
  AlertCircle, 
  ArrowUpRight, 
  ArrowDownRight, 
  Minus, 
  Download,
  MessageSquare,
  ShieldAlert,
  Zap,
  TrendingUp,
  Activity,
  Send,
  Loader2,
  Trash2,
  Clock,
  FileText
} from 'lucide-react';
import { 
  useGetAnalysis, 
  useDeleteAnalysis,
  useListChatMessages,
  getGetAnalysisQueryKey,
  getListChatMessagesQueryKey,
  Kpi, 
  Recommendation 
} from '@workspace/api-client-react';
import { useChat } from '@/hooks/use-chat';
import { useState, useRef, useEffect, useCallback } from 'react';
import { useLocation } from 'wouter';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  RadarChart,
} from 'recharts';
import { useLang } from '@/lib/language-context';
import { translations } from '@/lib/translations';

export default function AnalysisDetail() {
  const [, params] = useRoute('/analyses/:id');
  const [, setLocation] = useLocation();
  const id = Number(params?.id);
  const { lang } = useLang();
  const tx = translations[lang].analysis;
  const dateLocale = lang === 'ar' ? ar : enUS;
  
  const { data: analysis, isLoading, error } = useGetAnalysis(id, {
    query: { enabled: !!id, queryKey: getGetAnalysisQueryKey(id) }
  });

  const { data: chatHistory } = useListChatMessages(id, {
    query: { enabled: !!id, queryKey: getListChatMessagesQueryKey(id) }
  });

  const { messages, sendMessage, isTyping } = useChat(id, chatHistory || []);
  const [chatInput, setChatInput] = useState('');
  const chatScrollRef = useRef<HTMLDivElement>(null);
  
  const deleteAnalysis = useDeleteAnalysis();

  const exportToPDF = useCallback(() => {
    if (!analysis) return;
    const prevTitle = document.title;
    document.title = `${analysis.companyName || tx.unnamed} - ${analysis.periodLabel || ''}`;
    window.print();
    document.title = prevTitle;
  }, [analysis, tx.unnamed]);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim() || isTyping) return;
    sendMessage(chatInput);
    setChatInput('');
  };

  const handleDelete = () => {
    if (confirm(tx.deleteConfirm)) {
      deleteAnalysis.mutate({ id }, {
        onSuccess: () => setLocation('/dashboard')
      });
    }
  };

  if (isLoading) {
    return (
      <div className="p-8 max-w-7xl mx-auto w-full space-y-8 animate-pulse">
        <div className="h-10 bg-white/5 rounded w-1/3 mb-12" />
        <div className="flex gap-6">
          <div className="w-2/3 space-y-6">
            <div className="h-40 bg-white/5 rounded-2xl" />
            <div className="grid grid-cols-2 gap-4"><div className="h-24 bg-white/5 rounded-xl"/><div className="h-24 bg-white/5 rounded-xl"/></div>
            <div className="h-80 bg-white/5 rounded-2xl" />
          </div>
          <div className="w-1/3">
            <div className="h-[600px] bg-white/5 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !analysis) {
    return (
      <div className="p-8 flex items-center justify-center flex-1">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
          <h2 className="text-xl font-bold text-white mb-2">{tx.loadError}</h2>
          <p className="text-white/60">{tx.loadErrorDesc}</p>
        </div>
      </div>
    );
  }

  if (analysis.status === 'processing') {
    return (
      <div className="p-8 flex items-center justify-center flex-1 animate-in fade-in">
        <div className="text-center max-w-md bg-card border border-primary/20 rounded-2xl p-10">
          <Loader2 className="w-12 h-12 text-primary animate-spin mx-auto mb-6" />
          <h2 className="text-xl font-bold text-white mb-3">{tx.processingTitle}</h2>
          <p className="text-white/60">{tx.processingDesc}</p>
        </div>
      </div>
    );
  }

  if (analysis.status === 'failed') {
    return (
      <div className="p-8 flex items-center justify-center flex-1 animate-in fade-in">
        <div className="text-center max-w-md bg-destructive/10 border border-destructive/20 rounded-2xl p-10">
          <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-6" />
          <h2 className="text-xl font-bold text-destructive mb-3">{tx.failedTitle}</h2>
          <p className="text-white/70">{analysis.errorMessage || tx.failedDesc}</p>
        </div>
      </div>
    );
  }

  const fmtNum = (n: number) => Number.isInteger(n) ? String(n) : n.toFixed(2);

  const getScoreColor = (score: number | null) => {
    if (score === null) return 'text-white/40';
    if (score >= 80) return 'text-secondary';
    if (score >= 50) return 'text-primary';
    return 'text-red-400';
  };

  const getTrendIcon = (trend: 'up' | 'down' | 'flat') => {
    switch(trend) {
      case 'up': return <ArrowUpRight className="w-4 h-4 text-secondary" />;
      case 'down': return <ArrowDownRight className="w-4 h-4 text-red-400" />;
      case 'flat': return <Minus className="w-4 h-4 text-white/40" />;
    }
  };

  return (
    <div className="p-4 md:p-8 max-w-[1600px] mx-auto w-full animate-in fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-white">{analysis.companyName || tx.unnamed}</h1>
            {analysis.periodLabel && (
              <span className="px-2.5 py-1 rounded bg-primary/10 text-primary text-sm border border-primary/20">
                {analysis.periodLabel}
              </span>
            )}
          </div>
          <div className="flex items-center gap-4 text-white/50 text-sm">
            <span className="flex items-center gap-1"><FileText className="w-4 h-4" /> {analysis.fileName}</span>
            <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {format(new Date(analysis.createdAt), 'dd MMMM yyyy', { locale: dateLocale })}</span>
            {analysis.currency && <span>{tx.currency} {analysis.currency}</span>}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={handleDelete}
            disabled={deleteAnalysis.isPending}
            className="p-2.5 rounded-lg border border-white/10 text-white/50 hover:text-destructive hover:bg-destructive/10 transition-colors"
            title={tx.deleteTitle}
          >
            {deleteAnalysis.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : <Trash2 className="w-5 h-5" />}
          </button>
          <button
            onClick={exportToPDF}
            className="px-4 py-2.5 rounded-lg border border-white/10 text-white font-medium hover:bg-white/5 transition-colors flex items-center gap-2"
          >
            <Download className="w-4 h-4" /> {tx.exportPdf}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Main Content Column */}
        <div className="xl:col-span-2 space-y-8">
          
          {/* Executive Summary & Score */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-card border border-white/5 rounded-2xl p-6 md:p-8 hover:border-white/10 transition-colors">
              <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                {tx.execSummary}
              </h2>
              <div className="prose prose-invert prose-p:leading-relaxed max-w-none text-white/80">
                {analysis.summary}
              </div>
            </div>
            
            <div className="bg-card border border-white/5 rounded-2xl p-6 md:p-8 flex flex-col items-center justify-center text-center relative overflow-hidden hover:border-primary/30 transition-colors">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 to-transparent pointer-events-none" />
              <p className="text-white/60 font-medium mb-4 relative z-10">{tx.healthScore}</p>
              <div className="relative w-32 h-32 flex items-center justify-center z-10">
                <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                  <circle cx="64" cy="64" r="56" className="stroke-white/5 fill-none" strokeWidth="8" />
                  <circle 
                    cx="64" cy="64" r="56" 
                    className="stroke-primary fill-none transition-all duration-1000 ease-out" 
                    strokeWidth="8" 
                    strokeDasharray="351.85"
                    strokeDashoffset={351.85 - (351.85 * (analysis.healthScore || 0)) / 100}
                    strokeLinecap="round"
                  />
                </svg>
                <span className={`text-4xl font-bold ${getScoreColor(analysis.healthScore)}`}>
                  {analysis.healthScore != null ? fmtNum(analysis.healthScore) : '-'}
                </span>
              </div>
            </div>
          </div>

          {/* KPIs Grid */}
          <div>
            <h2 className="text-lg font-bold text-white mb-4">{tx.kpis}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {analysis.kpis.map(kpi => (
                <div key={kpi.id} className="bg-black/20 border border-white/5 rounded-xl p-4 hover:border-primary/20 hover:bg-primary/5 transition-all">
                  <p className="text-white/50 text-sm font-medium mb-1 truncate" title={kpi.label}>{kpi.label}</p>
                  <p className="text-xl font-bold text-white mb-2">{kpi.value}</p>
                  {kpi.delta !== null && (
                    <div className="flex items-center gap-1 text-xs font-medium">
                      {getTrendIcon(kpi.trend)}
                      <span className={kpi.trend === 'up' ? 'text-secondary' : kpi.trend === 'down' ? 'text-red-400' : 'text-white/40'}>
                        {kpi.delta > 0 ? '+' : ''}{Number(kpi.delta).toFixed(2)}%
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 gap-6">
            {analysis.radarMetrics && analysis.radarMetrics.length > 0 && (
              <div className="bg-card border border-white/5 rounded-2xl p-6 hover:border-white/10 transition-colors">
                <h2 className="text-lg font-bold text-white mb-6">{tx.radarTitle}</h2>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={analysis.radarMetrics}>
                      <PolarGrid stroke="rgba(255,255,255,0.1)" />
                      <PolarAngleAxis dataKey="axis" stroke="rgba(255,255,255,0.6)" fontSize={12} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                      <Radar name={tx.radarName} dataKey="score" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.3} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: 'hsl(var(--popover))', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </div>

          {/* Recommendations */}
          <div>
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-primary" />
              {tx.recommendations}
            </h2>
            <div className="space-y-4">
              {analysis.recommendations.map(rec => (
                <div key={rec.id} className="bg-card border border-white/5 rounded-xl p-5 flex gap-4 hover:border-white/10 transition-colors">
                  <div className="mt-1">
                    {rec.priority === 'high' ? (
                      <ShieldAlert className="w-5 h-5 text-red-400" />
                    ) : rec.priority === 'medium' ? (
                      <AlertCircle className="w-5 h-5 text-primary" />
                    ) : (
                      <Activity className="w-5 h-5 text-secondary" />
                    )}
                  </div>
                  <div>
                    <h3 className="font-bold text-white mb-1 flex items-center gap-2">
                      {rec.title}
                      <span className={`text-[10px] px-2 py-0.5 rounded-full border ${
                        rec.priority === 'high' ? 'bg-red-500/10 border-red-500/20 text-red-400' :
                        rec.priority === 'medium' ? 'bg-primary/10 border-primary/20 text-primary' :
                        'bg-secondary/10 border-secondary/20 text-secondary'
                      }`}>
                        {rec.priority === 'high' ? tx.priorityHigh : rec.priority === 'medium' ? tx.priorityMedium : tx.priorityLow}
                      </span>
                    </h3>
                    <p className="text-white/70 text-sm leading-relaxed mb-2">{rec.description}</p>
                    {rec.impact && (
                      <div className="inline-flex items-center gap-1 text-xs text-primary bg-primary/10 px-2 py-1 rounded border border-primary/20">
                        <TrendingUp className="w-3 h-3" />
                        {tx.impact} {rec.impact}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar: AI Copilot */}
        <div className="xl:col-span-1">
          <div className="bg-card border border-white/5 rounded-2xl flex flex-col h-[800px] sticky top-24 hover:border-primary/20 transition-colors">
            <div className="p-4 border-b border-white/5 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-white">{tx.chatTitle}</h3>
                <p className="text-xs text-white/50">{tx.chatSub}</p>
              </div>
            </div>

            <div 
              ref={chatScrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth"
            >
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-primary/20 flex-shrink-0 flex items-center justify-center">
                  <MessageSquare className="w-4 h-4 text-primary" />
                </div>
                <div className="bg-white/5 text-white/90 text-sm rounded-2xl rounded-tr-none p-3 max-w-[85%] leading-relaxed">
                  {tx.chatGreeting(analysis.companyName || (lang === 'ar' ? 'هذه الشركة' : 'this company'))}
                </div>
              </div>

              {messages.map((msg, i) => (
                <div key={msg.id || i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
                    msg.role === 'user' ? 'bg-white/10' : 'bg-primary/20'
                  }`}>
                    {msg.role === 'user' ? (
                      <span className="text-white/60 text-xs">{tx.chatYou}</span>
                    ) : (
                      <MessageSquare className="w-4 h-4 text-primary" />
                    )}
                  </div>
                  <div className={`text-sm rounded-2xl p-3 max-w-[85%] leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user' 
                      ? 'bg-primary text-primary-foreground rounded-tl-none' 
                      : 'bg-white/5 text-white/90 rounded-tr-none'
                  }`}>
                    {msg.content}
                    {msg.content === '' && isTyping && msg.role === 'assistant' && (
                      <span className="inline-flex gap-1">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
                        <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.2s]" />
                        <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:0.4s]" />
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-white/5">
              <form onSubmit={handleChatSubmit} className="relative">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={tx.chatPlaceholder}
                  className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 pl-12 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-primary transition-colors"
                  disabled={isTyping}
                  dir={lang === 'ar' ? 'rtl' : 'ltr'}
                />
                <button 
                  type="submit"
                  disabled={!chatInput.trim() || isTyping}
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-primary-foreground disabled:opacity-50 disabled:bg-white/10 disabled:text-white/30 transition-colors hover:bg-primary/90"
                >
                  <Send className="w-4 h-4 rtl:rotate-180" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
