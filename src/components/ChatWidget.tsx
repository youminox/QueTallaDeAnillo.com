"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CHAT_ENDPOINT, OPEN_CHAT_EVENT } from "@/lib/chat-constants";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const DEFAULT_WELCOME =
  "¡Hola! Soy el asesor especialista de QueTallaDeAnillo.com. Dime tu diámetro interior o circunferencia en milímetros, tu talla en España, México o EE. UU., o qué anillo (oro, plata 925, tungsteno, moissanita o anillo inteligente) estás buscando y te ayudo al instante.";

const INITIAL_SUGGESTIONS = [
  "¿Qué talla es 17 mm de diámetro en España y México/US?",
  "¿Debo pedir media talla más en un anillo ancho de tungsteno?",
  "¿Cómo elegir la talla del Oura Ring 4 o Samsung Galaxy Ring?",
];

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: DEFAULT_WELCOME },
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [visitorId, setVisitorId] = useState<string>("qtda-visitor");
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    try {
      let vid = localStorage.getItem("qtda_visitor_id");
      if (!vid) {
        vid = `qtda-${Math.random().toString(36).slice(2, 10)}`;
        localStorage.setItem("qtda_visitor_id", vid);
      }
      setVisitorId(vid);
    } catch {
      // ignore storage errors
    }

    fetch(CHAT_ENDPOINT)
      .then((r) => r.json())
      .then((d) => {
        if (d?.ok && d?.config?.welcome_message) {
          setMessages([{ role: "assistant", content: d.config.welcome_message }]);
        }
      })
      .catch(() => {});

    const onOpenEvent = (ev: Event) => {
      const custom = ev as CustomEvent<{ prompt?: string }>;
      setOpen(true);
      if (custom?.detail?.prompt) setInput(custom.detail.prompt);
    };
    window.addEventListener(OPEN_CHAT_EVENT, onOpenEvent);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, onOpenEvent);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  async function sendMessage(text: string) {
    const clean = text.trim();
    if (!clean || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: clean }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(CHAT_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat",
          visitor_id: visitorId,
          session_id: sessionId,
          page_url: window.location.href,
          message: clean,
        }),
      });
      const data = await res.json();
      if (data?.ok) {
        if (data.session_id) setSessionId(data.session_id);
        setMessages((prev) => [...prev, { role: "assistant", content: data.reply }]);
        if (Array.isArray(data.suggested_options) && data.suggested_options.length > 0) {
          setSuggestions(data.suggested_options);
        }
      } else {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content:
              "No pude responder en este instante. Prueba en unos segundos o usa nuestra Calculadora Interactiva de Tallas arriba.",
          },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Error temporal de conexión. Mientras tanto, consulta nuestra Calculadora Interactiva con equivalencias ES, ISO, US y México.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {open ? (
        <div className="flex h-[510px] w-[355px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-[#2c1d14]/15 bg-white shadow-2xl">
          <div className="flex items-center justify-between bg-[#2c1d14] px-4 py-3 text-[#faf3ec]">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eac2a2] text-sm font-black text-[#2c1d14]">
                💍
              </span>
              <div>
                <p className="font-display text-sm font-extrabold leading-tight">
                  Asesor QueTallaDeAnillo
                </p>
                <p className="font-mono text-[10px] text-[#eac2a2]">
                  En línea · Tallas ES/US/MX &amp; Joyería
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar chat"
              className="rounded-lg px-2 py-1 text-xs text-[#eac2a2] hover:bg-white/10 hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto bg-[#faf3ec] p-3.5 text-xs">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 leading-relaxed whitespace-pre-wrap ${
                    m.role === "user"
                      ? "bg-[#2c1d14] text-[#faf3ec]"
                      : "border border-[#e6d4c3] bg-white text-[#2c1d14] shadow-xs"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-[#e6d4c3] bg-white px-3.5 py-2 text-[#7c6050]">
                  Calculando talla exacta y equivalencias...
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {suggestions.length > 0 && (
            <div className="flex flex-wrap gap-1.5 border-t border-[#e6d4c3] bg-white px-3 py-2">
              {suggestions.slice(0, 3).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-[#e6d4c3] bg-[#faf3ec] px-2.5 py-1 text-[10px] font-semibold text-[#594133] hover:border-[#c87d4b] hover:text-[#2c1d14] cursor-pointer text-left"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-[#e6d4c3] bg-white p-2.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ej: 17.2 mm diámetro, talla 7 US o Pandora 54..."
              className="flex-1 rounded-full border border-[#e6d4c3] bg-[#faf3ec]/50 px-3.5 py-2 text-xs text-[#2c1d14] outline-none focus:border-[#2c1d14]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-full bg-[#2c1d14] px-4 py-2 text-xs font-extrabold text-[#faf3ec] hover:bg-[#432d20] disabled:opacity-50 cursor-pointer"
            >
              Enviar
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2.5 rounded-full border border-[#eac2a2]/50 bg-[#2c1d14] px-4 py-3 text-xs font-extrabold text-[#faf3ec] shadow-xl hover:bg-[#432d20] transition-transform hover:-translate-y-0.5 cursor-pointer"
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#eac2a2] text-xs text-[#2c1d14]">
            💍
          </span>
          <span>¿Qué talla llevo?</span>
        </button>
      )}
    </div>
  );
}
