import { useState, useCallback } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { ChatMessage, getListChatMessagesQueryKey } from '@workspace/api-client-react';
import { formatChatError, streamChatResponse } from '@/lib/stream-chat-response';

export function useChat(analysisId: number, initialMessages: ChatMessage[] = []) {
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
      await streamChatResponse({
        url: `${import.meta.env.BASE_URL}api/analyses/${analysisId}/chat`,
        content,
        onContent: (chunk) => {
          assistantContent += chunk;
          setMessages(prev => prev.map(m => m.id === assistantMsgId ? { ...m, content: assistantContent } : m));
        },
      });
    } catch (error) {
      console.error('Chat error:', error);
      const errorContent = formatChatError(error, assistantContent);
      setMessages(prev => prev.map(m => m.id === assistantMsgId ? { ...m, content: errorContent } : m));
    } finally {
      setIsTyping(false);
      queryClient.invalidateQueries({ queryKey: getListChatMessagesQueryKey(analysisId) });
    }
  }, [analysisId, queryClient]);

  return { messages, setMessages, sendMessage, isTyping };
}
