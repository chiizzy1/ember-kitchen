import { useState, useRef, useEffect, useCallback } from "react";
import { CHAT_GREETING, findResponse, type ChatResponse } from "../data/chatResponses";

interface Message {
  id: number;
  role: "user" | "bot";
  text: string;
  chips?: string[];
  action?: ChatResponse["action"];
}

let nextId = 0;

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [hasGreeted, setHasGreeted] = useState(false);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  // Focus input when panel opens
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  function openChat() {
    setIsOpen(true);
    if (!hasGreeted) {
      setHasGreeted(true);
      // Simulate the bot greeting with a short delay
      setIsTyping(true);
      setTimeout(() => {
        setIsTyping(false);
        setMessages([
          {
            id: nextId++,
            role: "bot",
            text: CHAT_GREETING.text,
            chips: CHAT_GREETING.chips,
          },
        ]);
      }, 800);
    }
  }

  const sendMessage = useCallback((text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = { id: nextId++, role: "user", text: text.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate AI "thinking" delay
    const delay = 1000 + Math.random() * 800;
    setTimeout(() => {
      const response = findResponse(text);
      const botMsg: Message = {
        id: nextId++,
        role: "bot",
        text: response.text,
        chips: response.chips,
        action: response.action,
      };
      setIsTyping(false);
      setMessages((prev) => [...prev, botMsg]);
    }, delay);
  }, []);

  function handleChip(chip: string) {
    // "Book Now ↓" triggers scroll
    if (chip.includes("Book Now")) {
      sendMessage("I'd like to book a table");
      setTimeout(() => {
        document.getElementById("reservation")?.scrollIntoView({ behavior: "smooth" });
      }, 2000);
      return;
    }
    sendMessage(chip);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    sendMessage(input);
  }

  // Format text: bold (**text**), newlines, and bullet points
  function formatText(text: string) {
    return text.split("\n").map((line, i) => {
      const parts = line.split(/(\*\*[^*]+\*\*)/g).map((part, j) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={j} className="font-semibold">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return part;
      });

      return (
        <span key={i}>
          {i > 0 && <br />}
          {parts}
        </span>
      );
    });
  }

  return (
    <>
      {/* ── Floating Bubble ── */}
      {!isOpen && (
        <button
          onClick={openChat}
          aria-label="Open chat"
          className="chat-bubble-enter fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-espresso text-white flex items-center justify-center shadow-2xl shadow-espresso/40 hover:scale-105 active:scale-95 transition-transform cursor-pointer"
        >
          <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            chat
          </span>
          {/* Pulse ring */}
          <span className="absolute inset-0 rounded-full bg-primary/30 animate-ping" />
        </button>
      )}

      {/* ── Chat Panel ── */}
      {isOpen && (
        <div className="chat-panel-enter fixed bottom-6 right-6 z-50 w-[380px] max-w-[calc(100vw-2rem)] h-[540px] max-h-[calc(100vh-4rem)] flex flex-col rounded-2xl overflow-hidden shadow-2xl shadow-espresso/30 border border-espresso/10">
          {/* Header */}
          <div className="bg-espresso px-5 py-4 flex items-center gap-3 shrink-0">
            {/* Bot avatar */}
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-primary text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                restaurant
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-semibold text-sm">Ember Kitchen AI</p>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400 shrink-0" />
                <p className="text-white/50 text-xs">Online — powered by AI</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close chat"
              className="text-white/50 hover:text-white transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-xl">close</span>
            </button>
          </div>

          {/* Messages */}
          <div ref={listRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-background-light chat-scrollbar">
            {messages.map((msg) => (
              <div key={msg.id}>
                <div className={`chat-msg-enter flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                  {/* Bot avatar (only for bot messages) */}
                  {msg.role === "bot" && (
                    <div className="w-7 h-7 rounded-full bg-espresso/10 flex items-center justify-center shrink-0 mt-1 mr-2">
                      <span
                        className="material-symbols-outlined text-espresso/60 text-sm"
                        style={{ fontVariationSettings: "'FILL' 1" }}
                      >
                        restaurant
                      </span>
                    </div>
                  )}
                  <div
                    className={`max-w-[75%] px-4 py-3 text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "bg-primary text-white rounded-2xl rounded-br-md"
                        : "bg-white text-espresso/85 rounded-2xl rounded-bl-md shadow-sm border border-espresso/5"
                    }`}
                  >
                    {formatText(msg.text)}
                  </div>
                </div>

                {/* Quick-reply chips */}
                {msg.role === "bot" && msg.chips && (
                  <div className="flex flex-wrap gap-2 mt-2.5 ml-9">
                    {msg.chips.map((chip) => (
                      <button
                        key={chip}
                        onClick={() => handleChip(chip)}
                        className="text-xs font-medium px-3.5 py-1.5 rounded-full border border-primary/30 text-primary hover:bg-primary hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-full bg-espresso/10 flex items-center justify-center shrink-0">
                  <span
                    className="material-symbols-outlined text-espresso/60 text-sm"
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    restaurant
                  </span>
                </div>
                <div className="bg-white px-4 py-3 rounded-2xl rounded-bl-md shadow-sm border border-espresso/5 flex items-center gap-1">
                  <span className="typing-dot w-2 h-2 rounded-full bg-espresso/30" />
                  <span className="typing-dot w-2 h-2 rounded-full bg-espresso/30" style={{ animationDelay: "0.15s" }} />
                  <span className="typing-dot w-2 h-2 rounded-full bg-espresso/30" style={{ animationDelay: "0.3s" }} />
                </div>
              </div>
            )}
          </div>

          {/* Input bar */}
          <form onSubmit={handleSubmit} className="shrink-0 bg-white border-t border-espresso/10 p-3 flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about our menu, hours, events…"
              className="flex-1 bg-background-light rounded-full px-4 py-2.5 text-sm text-espresso placeholder:text-espresso/40 focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              aria-label="Send message"
              className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shrink-0 hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer"
            >
              <span className="material-symbols-outlined text-lg">send</span>
            </button>
          </form>
        </div>
      )}
    </>
  );
}
