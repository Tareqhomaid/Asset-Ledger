import { Link } from 'wouter';
import { format } from 'date-fns';
import { ar, enUS } from 'date-fns/locale';
import { BarChart3, TrendingUp, TrendingDown, Minus, Clock, FileText, ChevronLeft, AlertCircle, Loader2, Scale, CheckCircle2, TriangleAlert, ArrowUpRight } from 'lucide-react';
import { useGetDashboardSummary, useListAnalyses } from '@workspace/api-client-react';
import { useLang } from '@/lib/language-context';
import { translations } from '@/lib/translations';

export default function DashboardPage() {
  const { data: summary, isLoading: isSummaryLoading } = useGetDashboardSummary();
  const { data: analyses, isLoading: isAnalysesLoading } = useListAnalyses();
  const { lang } = useLang();
  const tx = translations[lang].dashboard;
  const dateLocale = lang === 'ar' ? ar : enUS;

  const isLoading = isSummaryLoading || isAnalysesLoading;

  if (isLoading) {
    return (
      <div className="p-8 max-w-7xl mx-auto w-full space-y-8 animate-pulse">
        <div className="h-10 bg-white/5 rounded w-1/4" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="h-32 bg-white/5 rounded-2xl" />
          <div className="h-32 bg-white/5 rounded-2xl" />
          <div className="h-32 bg-white/5 rounded-2xl" />
        </div>
        <div className="h-64 bg-white/5 rounded-2xl" />
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-7xl mx-auto w-full space-y-8 animate-in fade-in">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">{tx.title}</h1>
        <p className="text-white/60">{tx.subtitle}</p>
      </div>

      {/* Aggregate Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-card border border-white/5 rounded-2xl p-6 relative overflow-hidden group hover:border-white/10 transition-colors">
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-15 transition-opacity">
            <FileText className="w-16 h-16 text-white" />
          </div>
          <p className="text-white/60 font-medium mb-2 relative z-10">{tx.totalAnalyses}</p>
          <p className="text-4xl font-bold text-white relative z-10">{summary?.totalAnalyses || 0}</p>
        </div>

        <div className="bg-card border border-white/5 rounded-2xl p-6 relative overflow-hidden group hover:border-primary/30 transition-colors">
          <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-15 transition-opacity">
            <BarChart3 className="w-16 h-16 text-primary" />
          </div>
          <p className="text-white/60 font-medium mb-2 relative z-10">{tx.avgHealth}</p>
          <div className="flex items-end gap-2 relative z-10">
            <p className="text-4xl font-bold text-primary">
              {summary?.averageHealthScore != null ? Number(summary.averageHealthScore).toFixed(2) : '-'}
            </p>
            <span className="text-white/40 font-medium mb-1">/ 100</span>
          </div>
        </div>

        <div className="bg-card border border-white/5 rounded-2xl p-6 relative overflow-hidden hover:border-white/10 transition-colors">
          <p className="text-white/60 font-medium mb-4 relative z-10">{tx.lastActivity}</p>
          {summary?.latestAnalysis ? (
            <div className="relative z-10">
              <p className="text-white font-medium truncate">{summary.latestAnalysis.fileName}</p>
              <div className="flex items-center gap-2 text-sm text-white/50 mt-1">
                <Clock className="w-3 h-3" />
                {format(new Date(summary.latestAnalysis.createdAt), 'dd MMMM yyyy', { locale: dateLocale })}
              </div>
            </div>
          ) : (
            <p className="text-white/40 text-sm">{tx.noActivity}</p>
          )}
        </div>
      </div>

      {/* Decision Support Card */}
      {(() => {
        const completed = analyses?.filter(a => a.status === 'completed') ?? [];
        const needsReview = completed.filter(a => a.healthScore !== null && a.healthScore < 60);
        const strong = completed.filter(a => a.healthScore !== null && a.healthScore >= 75);
        const avg = summary?.averageHealthScore ?? null;
        const verdict =
          avg === null ? null :
          avg >= 75 ? { label: tx.verdictStrong, color: '#22c55e', Icon: CheckCircle2 } :
          avg >= 50 ? { label: tx.verdictWatch,  color: '#e8a72f', Icon: TriangleAlert } :
          { label: tx.verdictUrgent, color: '#ef4444', Icon: AlertCircle };

        return (
          <div className="bg-card border rounded-2xl p-6 relative overflow-hidden"
            style={{ borderColor: 'rgba(232,167,47,0.25)' }}>
            <div className="absolute top-0 inset-x-0 h-[2px] rounded-t-2xl"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(232,167,47,0.6), transparent)' }} />

            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex items-center gap-3 shrink-0">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center border"
                  style={{ background: 'rgba(232,167,47,0.08)', borderColor: 'rgba(232,167,47,0.25)' }}>
                  <Scale className="w-5 h-5" style={{ color: '#e8a72f' }} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">{tx.decisionSupport}</h2>
                  <p className="text-xs text-white/40">{tx.basedOn}</p>
                </div>
              </div>

              <div className="hidden md:block w-px self-stretch bg-white/8" />

              <div className="flex flex-wrap gap-6 flex-1">
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">{completed.length}</p>
                  <p className="text-xs text-white/50 mt-0.5">{tx.completed}</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold" style={{ color: '#22c55e' }}>{strong.length}</p>
                  <p className="text-xs text-white/50 mt-0.5">{tx.strongPerf}</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold" style={{ color: needsReview.length > 0 ? '#ef4444' : '#22c55e' }}>
                    {needsReview.length}
                  </p>
                  <p className="text-xs text-white/50 mt-0.5">{tx.needsReview}</p>
                </div>
              </div>

              {verdict && (
                <div className="flex items-center gap-2 px-4 py-2 rounded-xl border shrink-0"
                  style={{ background: `${verdict.color}10`, borderColor: `${verdict.color}30` }}>
                  <verdict.Icon className="w-4 h-4 shrink-0" style={{ color: verdict.color }} />
                  <span className="font-semibold text-sm" style={{ color: verdict.color }}>{verdict.label}</span>
                </div>
              )}

              <Link href="/assistant"
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold border border-white/10 text-white/70 hover:text-white hover:border-white/20 transition-colors shrink-0">
                {tx.consultAssistant}
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        );
      })()}

      {/* Recent Analyses List */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" />
          {tx.analysesLog}
        </h2>

        {(!analyses || analyses.length === 0) ? (
          <div className="bg-card border border-white/5 rounded-2xl p-12 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
              <FileText className="w-8 h-8 text-white/20" />
            </div>
            <h3 className="text-lg font-medium text-white mb-2">{tx.noData}</h3>
            <p className="text-white/50 max-w-sm mb-6">{tx.noDataDesc}</p>
            <Link href="/upload" className="px-6 py-2.5 bg-white/10 text-white rounded-lg font-medium hover:bg-white/20 transition-colors">
              {tx.uploadNow}
            </Link>
          </div>
        ) : (
          <div className="bg-card border border-white/5 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-white/50 text-sm">
                    <th className="px-6 py-4 font-medium">{tx.colFile}</th>
                    <th className="px-6 py-4 font-medium">{tx.colCompany}</th>
                    <th className="px-6 py-4 font-medium text-center">{tx.colStatus}</th>
                    <th className="px-6 py-4 font-medium text-center">{tx.colHealth}</th>
                    <th className="px-6 py-4 font-medium">{tx.colDate}</th>
                    <th className="px-6 py-4 font-medium"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {analyses.map((analysis) => (
                    <tr key={analysis.id} className="hover:bg-white/[0.02] transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded bg-primary/10 flex items-center justify-center">
                            <FileText className="w-4 h-4 text-primary" />
                          </div>
                          <span className="font-medium text-white truncate max-w-[200px]" title={analysis.fileName}>
                            {analysis.fileName}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-white/70">
                        {analysis.companyName || '-'} <br/>
                        <span className="text-xs text-white/40">{analysis.periodLabel || ''}</span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        {analysis.status === 'completed' ? (
                          <span className="inline-flex items-center px-2 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-medium border border-secondary/20">
                            {tx.statusCompleted}
                          </span>
                        ) : analysis.status === 'processing' ? (
                          <span className="inline-flex items-center px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium border border-primary/20">
                            <Loader2 className="w-3 h-3 mr-1 animate-spin" /> {tx.statusProcessing}
                          </span>
                        ) : (
                          <span className="inline-flex items-center px-2 py-1 rounded-full bg-red-500/10 text-red-400 text-xs font-medium border border-red-500/20">
                            <AlertCircle className="w-3 h-3 mr-1" /> {tx.statusFailed}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {analysis.healthScore !== null ? (
                          <div className="flex items-center justify-center gap-2">
                            <span className={`font-bold ${
                              analysis.healthScore >= 70 ? 'text-secondary' :
                              analysis.healthScore >= 40 ? 'text-primary' : 'text-red-400'
                            }`}>
                              {Number.isInteger(analysis.healthScore) ? analysis.healthScore : Number(analysis.healthScore).toFixed(2)}
                            </span>
                          </div>
                        ) : '-'}
                      </td>
                      <td className="px-6 py-4 text-white/60 text-sm whitespace-nowrap">
                        {format(new Date(analysis.createdAt), 'yyyy/MM/dd', { locale: dateLocale })}
                      </td>
                      <td className="px-6 py-4 text-left">
                        <Link href={`/analyses/${analysis.id}`} className="inline-flex items-center justify-center p-2 rounded-lg text-white/40 hover:text-primary hover:bg-primary/10 transition-colors opacity-0 group-hover:opacity-100">
                          <ChevronLeft className="w-5 h-5 rtl:rotate-180" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
