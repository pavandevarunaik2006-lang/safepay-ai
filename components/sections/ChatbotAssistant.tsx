"use client";

import { useEffect, useRef, useState } from "react";
import GlowCard from "../ui/GlowCard";
import SectionHeader from "../ui/SectionHeader";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const quickPrompts = [
  "How do I spot a phishing email?",
  "Is this transaction safe?",
  "What is SIM swapping?",
  "How to secure my accounts?",
];

const aiResponses: Record<string, string> = {
  "how do i spot a phishing email?":
    "Look for these red flags: urgent language demanding immediate action, generic greetings like 'Dear Customer', mismatched sender domains, suspicious links (hover to preview), unexpected attachments, and requests for passwords or payment info. SafePay AI can scan any URL for you instantly.",
  "is this transaction safe?":
    "I can help assess transaction safety! Use our Scam Transaction Analyzer above — enter the amount, recipient, and description. I'll flag urgency language, unusual amounts, crypto/gift card requests, and known scam patterns. Never send money to unverified recipients.",
  "what is sim swapping?":
    "SIM swapping is when attackers trick your mobile carrier into transferring your phone number to their SIM card. Once they control your number, they can intercept 2FA codes and access your bank accounts. Protect yourself by using authenticator apps instead of SMS-based 2FA, setting a carrier PIN, and monitoring account activity.",
  "how to secure my accounts?":
    "Top security practices: enable multi-factor authentication (prefer app-based), use a password manager with unique passwords, monitor bank statements weekly, never share OTP codes, verify requests through official channels, and keep software updated. SafePay AI monitors threats 24/7 to keep you protected.",
};

function getAIResponse(input: string): string {
  const lower = input.toLowerCase();
  for (const [key, response] of Object.entries(aiResponses)) {
    if (lower.includes(key.slice(0, 20)) || key.includes(lower.slice(0, 15))) {
      return response;
    }
  }
  if (lower.includes("phish")) {
    return "Phishing attacks trick you into revealing sensitive info via fake emails, texts, or websites. Always verify sender identity, avoid clicking suspicious links, and use SafePay AI's URL scanner to check any link before visiting.";
  }
  if (lower.includes("password")) {
    return "Use strong, unique passwords (16+ characters) for every account. A password manager helps generate and store them securely. Enable MFA on all financial accounts and never reuse passwords across services.";
  }
  if (lower.includes("scam") || lower.includes("fraud")) {
    return "Common scams include romance fraud, investment schemes, tech support calls, and impersonation of banks/government. If something feels urgent or too good to be true, pause and verify independently. Report suspicious activity immediately.";
  }
  return "I'm SafePay AI, your cybersecurity assistant. I can help with phishing detection, transaction safety, account security, and fraud prevention. Try asking about phishing emails, transaction safety, SIM swapping, or account security best practices.";
}

export default function ChatbotAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hello! I'm SafePay AI, your cybersecurity assistant. Ask me anything about fraud prevention, phishing, or transaction safety.",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: getAIResponse(text) },
      ]);
      setTyping(false);
    }, 1200 + Math.random() * 800);
  };

  return (
    <section id="chatbot" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="AI Assistant"
          title="Security Chatbot"
          description="Get instant answers about cybersecurity threats, fraud prevention, and best practices from our AI-powered assistant."
        />

        <GlowCard className="max-w-3xl mx-auto flex flex-col h-[600px]" glow="cyan">
          <div className="flex items-center gap-3 pb-4 border-b border-slate-800">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-indigo-600 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
              </svg>
            </div>
            <div>
              <p className="font-semibold text-white">SafePay AI Assistant</p>
              <p className="text-xs text-emerald-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                Online — Ready to help
              </p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto py-4 space-y-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"} animate-fade-in`}
              >
                <div
                  className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-gradient-to-r from-cyan-600 to-indigo-600 text-white rounded-br-md"
                      : "bg-slate-800/80 text-slate-300 rounded-bl-md border border-slate-700/50"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex justify-start animate-fade-in">
                <div className="bg-slate-800/80 px-4 py-3 rounded-2xl rounded-bl-md border border-slate-700/50 flex gap-1">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="w-2 h-2 rounded-full bg-cyan-400"
                      style={{ animation: `typing-dot 1.4s ease-in-out ${i * 0.2}s infinite` }}
                    />
                  ))}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="flex flex-wrap gap-2 pb-3">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                onClick={() => sendMessage(prompt)}
                className="text-xs px-3 py-1.5 rounded-full bg-slate-800/80 text-slate-400 border border-slate-700 hover:border-cyan-500/30 hover:text-cyan-400 transition-all"
              >
                {prompt}
              </button>
            ))}
          </div>

          <div className="flex gap-2 pt-3 border-t border-slate-800">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
              placeholder="Ask about cybersecurity..."
              className="flex-1 px-4 py-3 rounded-xl bg-slate-900/80 border border-slate-700 text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50 transition-all text-sm"
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={!input.trim() || typing}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white hover:shadow-[0_0_20px_rgba(0,212,255,0.3)] transition-all disabled:opacity-50"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
        </GlowCard>
      </div>
    </section>
  );
}
