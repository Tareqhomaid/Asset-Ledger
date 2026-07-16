type ChatStreamEvent = {
  content?: unknown;
  done?: unknown;
  error?: unknown;
};

type StreamChatResponseOptions = {
  url: string;
  content: string;
  onContent: (content: string) => void;
};

export async function streamChatResponse({
  url,
  content,
  onContent,
}: StreamChatResponseOptions): Promise<void> {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Accept: 'text/event-stream',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ content }),
  });

  if (!response.ok) {
    const responseText = await response.text();
    throw new Error(
      responseText || `Chat request failed with status ${response.status}.`,
    );
  }

  if (!response.body) {
    throw new Error('The chat response did not include a stream.');
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let receivedContent = false;

  const processLine = (line: string) => {
    const normalizedLine = line.endsWith('\r') ? line.slice(0, -1) : line;
    if (!normalizedLine.startsWith('data:')) return;

    const payload = normalizedLine.slice(5).trim();
    if (!payload || payload === '[DONE]') return;

    let event: ChatStreamEvent;
    try {
      event = JSON.parse(payload) as ChatStreamEvent;
    } catch {
      throw new Error('The chat server returned an invalid stream event.');
    }

    if (typeof event.error === 'string' && event.error.trim()) {
      throw new Error(event.error);
    }

    if (typeof event.content === 'string' && event.content) {
      receivedContent = true;
      onContent(event.content);
    }
  };

  try {
    while (true) {
      const { value, done } = await reader.read();
      if (value) {
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';
        lines.forEach(processLine);
      }

      if (done) break;
    }

    buffer += decoder.decode();
    if (buffer.trim()) processLine(buffer);
  } finally {
    reader.releaseLock();
  }

  if (!receivedContent) {
    throw new Error('LM Studio completed without returning answer text.');
  }
}

export function formatChatError(error: unknown, partialContent = ''): string {
  const message =
    error instanceof Error && error.message
      ? error.message
      : 'Unable to complete the response. Please try again.';

  return partialContent ? `${partialContent}\n\n${message}` : message;
}
