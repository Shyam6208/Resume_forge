"use client";

import { useState, useRef, useEffect } from "react";
import { useResumeStore } from "@/store/resume.store";
import { useAuthStore } from "@/store/auth.store";
import type { AIChatMessage } from "@/lib/ai/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Bot, Send, User, Loader2, Sparkles, HelpCircle } from "lucide-react";
import toast from "react-hot-toast";

import { generateUUID } from "@/utils/uuid";

interface AIChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const QUICK_PROMPTS = [
  "How can I improve my professional summary?",
  "Suggest 3 strong bullet points for my experience",
  "What keywords am I missing for a Full Stack Developer?",
  "How do I highlight leadership in my projects?",
];

const INITIAL_MESSAGES: AIChatMessage[] = [
  {
    id: "welcome",
    role: "assistant",
    content:
      "Hello! I am your **ResumeForge AI Coach**. Ask me anything about your resume, bullet points, skills, ATS score, or career advice!",
    timestamp: "Just now",
  },
];

export function AIChatDrawer({ isOpen, onClose }: AIChatDrawerProps) {
  const currentResume = useResumeStore((s) => s.currentResume);
  const userType = useAuthStore((s) => s.userType);

  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [messages, setMessages] = useState<AIChatMessage[]>(INITIAL_MESSAGES);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (customPrompt?: string) => {
    const promptToSend = customPrompt || input;
    if (!promptToSend.trim() || isSending || !currentResume) return;

    const userMsg: AIChatMessage = {
      id: generateUUID(),
      role: "user",
      content: promptToSend.trim(),
      timestamp: "Just now",
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customPrompt) setInput("");
    setIsSending(true);

    try {
      // Trim history to last 6 messages before sending to reduce token usage
      const historyToSend = messages.slice(-6);

      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resumeData: currentResume.data,
          history: historyToSend,
          userPrompt: promptToSend.trim(),
          userType: userType || "developer",
          targetJob: currentResume.targetJob || currentResume.title,
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Failed to get AI response");
      }

      const data = await res.json();
      const assistantMsg: AIChatMessage = {
        id: generateUUID(),
        role: "assistant",
        content: data.reply || "I analyzed your request.",
        timestamp: "Just now",
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: unknown) {
      console.error("AI Chat error:", err);
      toast.error(err instanceof Error ? err.message : "AI assistant failed to respond");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="right" className="w-full sm:max-w-md bg-[#090D16] border-l border-white/[0.08] text-slate-100 flex flex-col h-full p-0 shadow-2xl">
        {/* Header */}
        <SheetHeader className="p-4 border-b border-white/[0.08] bg-slate-950/80 backdrop-blur-xl">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400 border border-sky-500/20">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <SheetTitle className="text-sm font-bold text-white">ResumeForge AI Assistant</SheetTitle>
              <SheetDescription className="text-xs text-slate-400">
                Context-aware HR & Career Coach
              </SheetDescription>
            </div>
          </div>
        </SheetHeader>

        {/* Quick Prompts Bar */}
        <div className="p-3 border-b border-white/[0.06] bg-slate-900/40 space-y-1.5">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Quick Suggestions:</span>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_PROMPTS.map((qp, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handleSendMessage(qp)}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-white/[0.04] hover:bg-cyan-500/10 border border-white/[0.06] hover:border-sky-500/30 text-slate-300 hover:text-cyan-300 transition-colors text-left"
              >
                💡 {qp}
              </button>
            ))}
          </div>
        </div>

        {/* Message Log */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start gap-2.5 ${
                msg.role === "user" ? "flex-row-reverse" : "flex-row"
              }`}
            >
              <div
                className={`w-7 h-7 rounded-lg shrink-0 flex items-center justify-center text-xs font-bold ${
                  msg.role === "user"
                    ? "bg-sky-500 text-slate-950 font-semibold"
                    : "bg-white/[0.05] border border-white/[0.08] text-cyan-400"
                }`}
              >
                {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>

              <div
                className={`max-w-[80%] p-3 rounded-2xl text-xs leading-relaxed space-y-1 ${
                  msg.role === "user"
                    ? "bg-sky-500/15 border border-sky-500/25 text-slate-100 rounded-tr-none shadow-sm"
                    : "bg-slate-900/80 border border-white/[0.08] text-slate-200 rounded-tl-none"
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.content}</div>
                <span className="text-[10px] opacity-60 block text-right">{msg.timestamp}</span>
              </div>
            </div>
          ))}
          {isSending && (
            <div className="flex items-center gap-2 text-xs text-cyan-400 bg-slate-900/80 p-3 rounded-xl border border-white/[0.08] w-fit">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>AI is thinking...</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 border-t border-white/[0.08] bg-[#090D16] flex items-center gap-2">
          <Input
            placeholder="Ask AI anything about your resume..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
            className="text-xs bg-slate-900/80 border-white/[0.08] focus:border-cyan-500 focus:ring-cyan-500/20 text-white h-10 rounded-xl"
          />
          <Button
            type="button"
            disabled={isSending || !input.trim()}
            onClick={() => handleSendMessage()}
            className="h-10 px-4 bg-gradient-to-b from-sky-400 to-sky-500 hover:from-sky-300 hover:to-sky-400 text-slate-950 font-semibold shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_4px_14px_rgba(14,165,233,0.25)] rounded-xl shadow-md shadow-sky-500/20 transition-all active:scale-95 disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
