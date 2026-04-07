"use client";

import * as React from "react";
import { Send, Paperclip, Mic } from "lucide-react";

const WEBHOOK_URL = "https://n8n.lobarevds.ru/webhook/legal-assistant";

type Role = "user" | "assistant";

interface Message {
  id: string;
  role: Role;
  text: string;
}

function generateSessionId() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

export function ChatContainer() {
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [input, setInput] = React.useState("");
  const [loading, setLoading] = React.useState(false);
  const [sessionId] = React.useState(generateSessionId);
  const bottomRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage() {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Message = { id: crypto.randomUUID(), role: "user", text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, sessionId }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();
      // n8n can return { output }, { message }, { response }, or a plain string
      const reply =
        typeof data === "string"
          ? data
          : data.output ?? data.message ?? data.response ?? data.text ?? JSON.stringify(data);

      const aiMsg: Message = { id: crypto.randomUUID(), role: "assistant", text: reply };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      const errMsg: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        text: "Произошла ошибка при обращении к серверу. Попробуйте ещё раз.",
      };
      setMessages((prev) => [...prev, errMsg]);
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <div className="flex flex-col min-h-full bg-slate-50 relative">
      {/* Messages Area */}
      <div className="flex-1 py-6">
        <div className="max-w-5xl mx-auto w-full px-4 md:px-6 space-y-6">
          {messages.length === 0 && !loading && (
            <p className="text-center text-slate-400 text-sm mt-10">
              Задайте вопрос Angelica AI — юридическому ассистенту
            </p>
          )}

          {messages.map((msg) =>
            msg.role === "user" ? (
              <div key={msg.id} className="flex justify-end">
                <div className="w-full bg-slate-200 text-slate-900 px-6 py-4 rounded-2xl rounded-tr-sm shadow-sm md:text-[15px]">
                  {msg.text}
                </div>
              </div>
            ) : (
              <div key={msg.id} className="flex justify-start">
                <div className="w-full bg-white border border-slate-200 px-6 py-5 rounded-2xl rounded-tl-sm shadow-sm">
                  <p className="text-slate-700 md:text-[15px] leading-relaxed whitespace-pre-wrap">
                    {msg.text}
                  </p>
                </div>
              </div>
            )
          )}

          {loading && (
            <div className="flex justify-start">
              <div className="bg-white border border-slate-200 px-6 py-4 rounded-2xl rounded-tl-sm shadow-sm">
                <span className="inline-flex gap-1">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:0ms]" />
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:150ms]" />
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:300ms]" />
                </span>
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      {/* Input Area */}
      <div className="sticky bottom-0 bg-white border-t border-slate-200 py-4 z-10 w-full">
        <div className="max-w-5xl mx-auto w-full px-4 md:px-6">
          <div className="relative rounded-xl border border-slate-300 bg-background shadow-sm focus-within:ring-2 focus-within:ring-emerald-500/50 focus-within:border-emerald-500 transition-all">
            <textarea
              className="w-full min-h-[56px] max-h-32 p-4 pb-14 bg-transparent resize-none outline-none text-sm placeholder:text-slate-400"
              placeholder="Введите сообщение или задайте вопрос..."
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              disabled={loading}
            />
            <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center">
              <div className="flex gap-1">
                <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                  <Paperclip className="w-5 h-5" />
                </button>
                <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                  <Mic className="w-5 h-5" />
                </button>
              </div>
              <button
                onClick={sendMessage}
                disabled={loading || !input.trim()}
                className="p-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="text-center mt-3">
            <p className="text-xs text-slate-400">
              Angelica AI может допускать ошибки. Проверяйте важную юридическую информацию.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
