import { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, Plus, Trash2, Loader2 } from 'lucide-react';
import {
  useListChatSessions,
  useCreateChatSession,
  useDeleteChatSession,
  useListSessionMessages,
  getListChatSessionsQueryKey,
  getListSessionMessagesQueryKey,
  ChatSession,
} from '@workspace/api-client-react';
import { useQueryClient } from '@tanstack/react-query';
import { useSessionChat } from '@/hooks/use-session-chat';
import { useLang } from '@/lib/language-context';
import { translations } from '@/lib/translations';
import { format } from 'date-fns';
import { ar, enUS } from 'date-fns/locale';

function ChatPane({ session }: { session: ChatSession }) {
  const { lang } = useLang();
  const tx = translations[lang].assistantPage;
  const dateLocale = lang === 'ar' ? ar : enUS;

  const { data: history, isLoading: isHistoryLoading } = useListSessionMessages(session.id, {
    query: { queryKey: getListSessionMessagesQueryKey(session.id) },
  });

  const { messages, setMessages, sendMessage, isTyping } = useSessionChat(session.id, history || []);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const hasSyncedHistory = useRef(false);

  useEffect(() => {
    if (history && !hasSyncedHistory.current) {
      setMessages(history);
      hasSyncedHistory.current = true;
    }
  }, [history, setMessages]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isTyping]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping || isHistoryLoading) return;
    sendMessage(input);
    setInput('');
  };

  return (
    <div className="flex flex-col h-full">
      {/* Chat header */}
      <div className="p-4 border-b border-white/5 flex items-center gap-3 shrink-0">
        <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center">
          <MessageSquare className="w-4 h-4 text-primary" />
        </div>
        <div className="min-w-0">
          <p className="font-semibold text-white truncate">{session.title}</p>
          <p className="text-xs text-white/40">
            {format(new Date(session.createdAt), 'dd MMM yyyy', { locale: dateLocale })}
          </p>
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
        <div className="flex gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex-shrink-0 flex items-center justify-center">
            <MessageSquare className="w-4 h-4 text-primary" />
          </div>
          <div className="bg-white/5 text-white/90 text-sm rounded-2xl rounded-tr-none p-3 max-w-[85%] leading-relaxed">
            {lang === 'ar'
              ? 'مرحباً! أنا مساعدك المالي الذكي. اسألني عن أي تحليل رفعته، أو اطلب توصيات بناءً على بياناتك.'
              : 'Hello! I\'m your AI financial assistant. Ask me about any analysis you\'ve uploaded, or request data-driven recommendations.'}
          </div>
        </div>

        {messages.map((msg, i) => (
          <div key={msg.id || i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${msg.role === 'user' ? 'bg-white/10' : 'bg-primary/20'}`}>
              {msg.role === 'user'
                ? <span className="text-white/60 text-xs">{lang === 'ar' ? 'أنت' : 'You'}</span>
                : <MessageSquare className="w-4 h-4 text-primary" />}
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

      {/* Input */}
      <div className="p-4 border-t border-white/5 shrink-0">
        <form onSubmit={handleSubmit} className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={lang === 'ar' ? 'اسأل المساعد الذكي...' : 'Ask the AI assistant...'}
            className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 pl-12 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-primary transition-colors"
            disabled={isTyping || isHistoryLoading}
            dir={lang === 'ar' ? 'rtl' : 'ltr'}
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping || isHistoryLoading}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-primary-foreground disabled:opacity-50 disabled:bg-white/10 disabled:text-white/30 transition-colors hover:bg-primary/90"
          >
            <Send className="w-4 h-4 rtl:rotate-180" />
          </button>
        </form>
      </div>
    </div>
  );
}

export default function AssistantPage() {
  const { lang } = useLang();
  const tx = translations[lang].assistantPage;
  const queryClient = useQueryClient();

  const { data: sessions = [], isLoading } = useListChatSessions({
    query: { queryKey: getListChatSessionsQueryKey() },
  });

  const createSession = useCreateChatSession();
  const deleteSession = useDeleteChatSession();

  const [activeId, setActiveId] = useState<number | null>(null);
  const activeSession = sessions.find(s => s.id === activeId) ?? null;

  // Auto-select most recent session
  useEffect(() => {
    if (sessions.length > 0 && activeId === null) {
      setActiveId(sessions[0].id);
    }
  }, [sessions]);

  const handleNew = async () => {
    const s = await createSession.mutateAsync();
    queryClient.invalidateQueries({ queryKey: getListChatSessionsQueryKey() });
    setActiveId(s.id);
  };

  const handleDelete = async (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    await deleteSession.mutateAsync({ sessionId: id });
    queryClient.invalidateQueries({ queryKey: getListChatSessionsQueryKey() });
    if (activeId === id) setActiveId(sessions.find(s => s.id !== id)?.id ?? null);
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Page header */}
      <div className="px-4 md:px-8 pt-6 pb-4 shrink-0">
        <h1 className="text-2xl font-bold text-white">{tx.title}</h1>
        <p className="text-white/50 text-sm mt-1">{tx.subtitle}</p>
      </div>

      {/* Main layout: sidebar + chat */}
      <div className="flex-1 flex gap-0 overflow-hidden px-4 md:px-8 pb-6 gap-4">

        {/* Sessions sidebar */}
        <div className="w-60 shrink-0 flex flex-col gap-2 overflow-hidden">
          <button
            onClick={handleNew}
            disabled={createSession.isPending}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary/10 border border-primary/20 text-primary text-sm font-semibold hover:bg-primary/15 transition-colors w-full"
          >
            {createSession.isPending
              ? <Loader2 className="w-4 h-4 animate-spin" />
              : <Plus className="w-4 h-4" />}
            {lang === 'ar' ? 'محادثة جديدة' : 'New Chat'}
          </button>

          <div className="flex-1 overflow-y-auto space-y-1 min-h-0">
            {isLoading && (
              <div className="space-y-2 pt-2">
                {[1,2,3].map(i => <div key={i} className="h-10 bg-white/5 rounded-lg animate-pulse" />)}
              </div>
            )}
            {sessions.map(session => (
              <button
                key={session.id}
                onClick={() => setActiveId(session.id)}
                className={`w-full text-start px-3 py-2.5 rounded-lg text-sm transition-all flex items-center gap-2 group ${
                  activeId === session.id
                    ? 'bg-primary/10 border border-primary/20 text-white'
                    : 'text-white/50 hover:bg-white/5 hover:text-white/80 border border-transparent'
                }`}
              >
                <MessageSquare className="w-3.5 h-3.5 shrink-0 opacity-60" />
                <span className="truncate flex-1">{session.title}</span>
                <span
                  onClick={(e) => handleDelete(session.id, e)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded hover:text-red-400 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                </span>
              </button>
            ))}
            {!isLoading && sessions.length === 0 && (
              <p className="text-white/25 text-xs text-center pt-6">
                {lang === 'ar' ? 'لا توجد محادثات بعد' : 'No chats yet'}
              </p>
            )}
          </div>
        </div>

        {/* Chat area */}
        <div className="flex-1 bg-card border border-white/5 rounded-2xl overflow-hidden min-h-0 hover:border-primary/20 transition-colors">
          {activeSession ? (
            <ChatPane key={activeSession.id} session={activeSession} />
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center h-full text-center px-8">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 border border-primary/20">
                <MessageSquare className="w-8 h-8 text-primary/60" />
              </div>
              <p className="text-white/40 text-sm">
                {lang === 'ar' ? 'ابدأ محادثة جديدة من الشريط الجانبي' : 'Start a new chat from the sidebar'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
