/**
 * useChat — streaming LLM chat hook connected to the EXOCORTEX LLM gateway.
 *
 * Features:
 *   - Streams token-by-token via SSE
 *   - Tracks message history
 *   - Handles errors and loading state
 */

import { useState, useCallback, useRef } from "react";
import { llm, Message, APIError } from "@/lib/api";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  isStreaming?: boolean;
}

export function useChat(systemPrompt = "") {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<boolean>(false);

  const sendMessage = useCallback(
    async (userInput: string) => {
      if (!userInput.trim() || isLoading) return;

      setError(null);
      abortRef.current = false;

      const userMsg: ChatMessage = {
        id: crypto.randomUUID(),
        role: "user",
        content: userInput,
      };

      const assistantId = crypto.randomUUID();
      const assistantMsg: ChatMessage = {
        id: assistantId,
        role: "assistant",
        content: "",
        isStreaming: true,
      };

      setMessages((prev) => [...prev, userMsg, assistantMsg]);
      setIsLoading(true);

      // Build message history for API
      const apiMessages: Message[] = [
        ...messages.map((m) => ({ role: m.role, content: m.content })),
        { role: "user", content: userInput },
      ];

      try {
        let fullContent = "";
        for await (const chunk of llm.stream(apiMessages, systemPrompt)) {
          if (abortRef.current) break;
          fullContent += chunk;
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, content: fullContent } : m
            )
          );
        }
        // Mark streaming complete
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId ? { ...m, isStreaming: false } : m
          )
        );
      } catch (err) {
        const msg = err instanceof APIError ? err.message : "Chat failed. Try again.";
        setError(msg);
        setMessages((prev) => prev.filter((m) => m.id !== assistantId));
      } finally {
        setIsLoading(false);
      }
    },
    [messages, isLoading, systemPrompt]
  );

  const clearChat = useCallback(() => {
    abortRef.current = true;
    setMessages([]);
    setError(null);
  }, []);

  return { messages, isLoading, error, sendMessage, clearChat };
}
