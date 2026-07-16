import { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send } from 'lucide-react';
import { useListDashboardChatMessages, getListDashboardChatMessagesQueryKey } from '@workspace/api-client-react';
import { useDashboardChat } from '@/hooks/use-dashboard-chat';

export function DashboardAssistant() {
  const { data: chatHistory } = useListDashboardChatMessages({
    query: { queryKey: getListDashboardChatMessagesQueryKey() }
  });

  const { messages, sendMessage, isTyping } = useDashboardChat(chatHistory || []);
  const [input, setInput] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;
    sendMessage(input);
    setInput('');
  };

  return (
    <div className="bg-card border border-white/5 rounded-2xl flex flex-col h-full min-h-[600px] hover:border-primary/20 transition-colors">
      <div className="p-4 border-b border-white/5 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
          <MessageSquare className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h3 className="font-bold text-white">المساعد الذكي</h3>
          <p className="text-xs text-white/50">اسأل عن أي تحليل من تحليلاتك أو اطلب توصيات</p>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth">
        <div className="flex gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex-shrink-0 flex items-center justify-center">
            <MessageSquare className="w-4 h-4 text-primary" />
          </div>
          <div className="bg-white/5 text-white/90 text-sm rounded-2xl rounded-tr-none p-3 max-w-[85%] leading-relaxed">
            مرحباً! أنا مساعدك المالي الذكي. اسألني عن أي تحليل رفعته، أو اطلب توصيات بناءً على بياناتك.
          </div>
        </div>

        {messages.map((msg, i) => (
          <div key={msg.id || i} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
            <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center ${
              msg.role === 'user' ? 'bg-white/10' : 'bg-primary/20'
            }`}>
              {msg.role === 'user' ? (
                <span className="text-white/60 text-xs">أنت</span>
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
        <form onSubmit={handleSubmit} className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="اسأل المساعد الذكي..."
            className="w-full bg-black/20 border border-white/10 rounded-xl py-3 px-4 pl-12 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-primary transition-colors"
            disabled={isTyping}
            dir="rtl"
          />
          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-lg bg-primary text-primary-foreground disabled:opacity-50 disabled:bg-white/10 disabled:text-white/30 transition-colors hover:bg-primary/90"
          >
            <Send className="w-4 h-4 rtl:rotate-180" />
          </button>
        </form>
      </div>
    </div>
  );
}
