import { useState, useRef } from 'react';
import { useLocation } from 'wouter';
import { UploadCloud, FileText, CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react';
import { useCreateAnalysis } from '@workspace/api-client-react';
import { useLang } from '@/lib/language-context';
import { translations } from '@/lib/translations';

export default function UploadPage() {
  const [, setLocation] = useLocation();
  const [file, setFile] = useState<File | null>(null);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const { lang } = useLang();
  const tx = translations[lang].upload;

  const toggleGoal = (value: string) => {
    setSelectedGoals(prev =>
      prev.includes(value) ? prev.filter(g => g !== value) : [...prev, value]
    );
  };
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const createAnalysis = useCreateAnalysis();

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (selectedFile: File) => {
    if (selectedFile.size > 20 * 1024 * 1024) {
      alert(tx.errSize);
      return;
    }
    setFile(selectedFile);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    const goal = selectedGoals.length > 0 ? selectedGoals.join('، ') : undefined;
    createAnalysis.mutate({ data: { file, goal } }, {
      onSuccess: (analysis) => {
        setLocation(`/analyses/${analysis.id}`);
      },
      onError: () => {
        alert(tx.errUpload);
      }
    });
  };

  const isUploading = createAnalysis.isPending;

  if (isUploading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center max-w-xl mx-auto w-full px-4 animate-in fade-in">
        <div className="bg-card border border-primary/20 rounded-2xl p-12 w-full flex flex-col items-center text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/5 animate-pulse" />
          <div className="relative z-10">
            <div className="w-24 h-24 rounded-full border-4 border-primary/20 border-t-primary animate-spin mb-8" />
            <h2 className="text-2xl font-bold text-white mb-3">{tx.processingTitle}</h2>
            <p className="text-white/60 mb-8 max-w-sm">{tx.processingDesc}</p>
            <div className="w-full max-w-xs bg-black/40 h-2 rounded-full overflow-hidden">
              <div className="bg-primary h-full rounded-full w-1/2 animate-[pulse_2s_ease-in-out_infinite] shadow-[0_0_10px_rgba(255,255,255,0.15)]" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col items-center pt-20 px-4">
      <div className="max-w-2xl w-full animate-in fade-in slide-in-from-bottom-8">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{tx.title}</h1>
          <p className="text-white/60 text-lg">{tx.subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div
            className={`border-2 border-dashed rounded-2xl p-10 text-center transition-all ${
              dragActive
                ? "border-primary bg-primary/5"
                : file
                  ? "border-secondary/50 bg-secondary/5"
                  : "border-white/10 hover:border-white/20 bg-card hover:bg-white/[0.02]"
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
          >
            <input
              type="file"
              ref={inputRef}
              onChange={handleChange}
              className="hidden"
              accept=".pdf,.xlsx,.xls,.csv"
            />

            {file ? (
              <div className="flex flex-col items-center animate-in zoom-in-95">
                <div className="w-16 h-16 rounded-full bg-secondary/20 flex items-center justify-center mb-4">
                  <FileText className="w-8 h-8 text-secondary" />
                </div>
                <p className="text-xl font-medium text-white mb-2">{file.name}</p>
                <p className="text-white/50 text-sm mb-4">
                  {(file.size / (1024 * 1024)).toFixed(2)} MB
                </p>
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setFile(null); }}
                  className="text-sm text-destructive hover:text-red-400 transition-colors"
                >
                  {tx.remove}
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4">
                  <UploadCloud className="w-8 h-8 text-white/40" />
                </div>
                <p className="text-xl font-medium text-white mb-2">{tx.dropTitle}</p>
                <p className="text-white/50 text-sm mb-6">{tx.dropSub}</p>
                <div className="px-6 py-2.5 bg-white/10 text-white rounded-lg font-medium hover:bg-white/20 transition-colors pointer-events-none">
                  {tx.browse}
                </div>
              </div>
            )}

            <div
              className="mt-6 pt-6 border-t border-white/10"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="text-sm font-medium text-white/70 mb-3 text-center">{tx.goalLabel}</p>
              <div className="flex flex-wrap justify-center gap-2">
                {tx.goals.map((label, i) => {
                  const selected = selectedGoals.includes(label);
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => toggleGoal(label)}
                      className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${
                        selected
                          ? 'bg-primary text-primary-foreground border-primary shadow-[0_2px_10px_rgba(255,255,255,0.12)]'
                          : 'bg-white/5 text-white/50 border-white/10 hover:bg-white/10 hover:text-white hover:border-white/20'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={!file || createAnalysis.isPending}
            className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${
              file && !createAnalysis.isPending
                ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_2px_16px_rgba(255,255,255,0.12)] hover:shadow-[0_2px_24px_rgba(255,255,255,0.18)] cursor-pointer"
                : "bg-white/5 text-white/40 cursor-not-allowed"
            }`}
          >
            {createAnalysis.isPending ? (
              <><Loader2 className="w-5 h-5 animate-spin" /> {tx.uploading}</>
            ) : (
              <><CheckCircle2 className="w-5 h-5" /> {tx.submit}</>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
