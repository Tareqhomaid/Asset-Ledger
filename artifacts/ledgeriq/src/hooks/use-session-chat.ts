import { useState, useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { ChatMessage, getListSessionMessagesQueryKey, getListChatSessionsQueryKey } from '@workspace/api-client-react';

export function useSessionChat(sessionId: number, initialMessages: ChatMessage[] = []) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [isTyping, setIsTyping] = useState(false);
  const queryClient = useQueryClient();

  const sendMessage = useCallback(async (content: string) => {
    const userMsg: ChatMessage = { id: Date.now(), role: 'user', content, createdAt: new Date().toISOString() };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    const assistantMsgId = Date.now() + 1;
    let assistantContent = '';
    setMessages(prev => [...prev, { id: assistantMsgId, role: 'assistant', content: '', createdAt: new Date().toISOString() }]);

    try {
      const res = await fetch(`${import.meta.env.BASE_URL}api/dashboard/chat/sessions/${sessionId}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });

      if (!res.body) throw new Error('No response body');

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let done = false;
      let buffer = '';

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        if (value) {
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop() || '';
          for (const line of lines) {
            if (line.startsWith('data: ')) {
              const dataStr = line.slice(6).trim();
              if (!dataStr || dataStr === '[DONE]') continue;
              try {
                const data = JSON.parse(dataStr);
                if (data.content) {
                  assistantContent += data.content;
                  setMessages(prev => prev.map(m => m.id === assistantMsgId ? { ...m, content: assistantContent } : m));
                }
              } catch {}
            }
          }
        }
      }
    } catch (error) {
      console.error('Session chat error:', error);
    } finally {
      setIsTyping(false);
      queryClient.invalidateQueries({ queryKey: getListSessionMessagesQueryKey(sessionId) });
      queryClient.invalidateQueries({ queryKey: getListChatSessionsQueryKey() });
    }
  }, [sessionId, queryClient]);

  return { messages, setMessages, sendMessage, isTyping };
}
