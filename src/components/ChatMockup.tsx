import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { conversations, chatMessages } from '../data/mock';

const ChatMockup: React.FC = () => {
  const [active, setActive] = useState(0);
  const [visibleCount, setVisibleCount] = useState(1);

  useEffect(() => {
    setVisibleCount(1);
    const timers: ReturnType<typeof setTimeout>[] = [];
    chatMessages.forEach((_, i) => {
      timers.push(setTimeout(() => setVisibleCount(i + 1), 400 + i * 700));
    });
    return () => timers.forEach(clearTimeout);
  }, [active]);

  return (
    <div className="relative mx-auto w-full max-w-lg">
      <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-r from-[#00C9FF]/30 via-[#7B1FA2]/20 to-[#92FE9D]/30 blur-2xl" />
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#0F1C30]/90 shadow-2xl shadow-black/40 backdrop-blur-xl"
      >
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          <span className="ml-3 text-xs font-medium text-white/40">FluxChat — Bureau</span>
        </div>

        <div className="flex h-[420px] sm:h-[460px]">
          <div className="hidden w-[42%] flex-col border-r border-white/10 sm:flex">
            <div className="border-b border-white/10 px-3 py-3">
              <div className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2">
                <svg className="h-3.5 w-3.5 text-white/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="7" />
                  <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
                </svg>
                <span className="text-[11px] text-white/35">Rechercher…</span>
              </div>
            </div>
            <div className="flex-1 overflow-hidden py-1">
              {conversations.map((c, i) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`flex w-full items-center gap-2.5 px-3 py-2.5 text-left transition-colors ${
                    active === i ? 'bg-white/10' : 'hover:bg-white/5'
                  }`}
                >
                  <div className="relative shrink-0">
                    <img
                      src={c.avatar}
                      alt={c.name}
                      className="h-9 w-9 rounded-full object-cover"
                    />
                    {c.online && (
                      <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-[#0F1C30] bg-[#28C840]" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className="truncate text-xs font-semibold text-white">{c.name}</span>
                      <span className="shrink-0 text-[10px] text-white/35">{c.time}</span>
                    </div>
                    <p className="truncate text-[10px] text-white/45">{c.lastMessage}</p>
                  </div>
                  {c.unread > 0 && (
                    <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#007BFF] px-1 text-[9px] font-bold text-white">
                      {c.unread}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-1 flex-col">
            <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3">
              <img
                src={conversations[active].avatar}
                alt={conversations[active].name}
                className="h-8 w-8 rounded-full object-cover"
              />
              <div>
                <p className="text-sm font-semibold text-white">{conversations[active].name}</p>
                <p className="text-[10px] text-[#40E0D0]">
                  {conversations[active].online ? 'En ligne' : conversations[active].role}
                </p>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-end gap-2.5 overflow-hidden px-3 py-4">
              <AnimatePresence mode="popLayout">
                {chatMessages.slice(0, visibleCount).map((m) => (
                  <motion.div
                    key={`${active}-${m.id}`}
                    initial={{ opacity: 0, y: 16, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[12px] leading-relaxed ${
                        m.from === 'me'
                          ? 'rounded-br-md bg-gradient-to-br from-[#007BFF] to-[#00C9FF] text-white'
                          : 'rounded-bl-md bg-white/10 text-white/90'
                      }`}
                    >
                      {m.file ? (
                        <div className="flex items-center gap-2">
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15">
                            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
                              <path d="M14 2v6h6" />
                            </svg>
                          </span>
                          <span className="font-medium">{m.text}</span>
                        </div>
                      ) : (
                        m.text
                      )}
                      <div
                        className={`mt-1 text-[9px] ${
                          m.from === 'me' ? 'text-white/70' : 'text-white/40'
                        }`}
                      >
                        {m.time}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            <div className="border-t border-white/10 px-3 py-3">
              <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2.5">
                <svg className="h-4 w-4 shrink-0 text-white/35" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" strokeLinecap="round" />
                </svg>
                <span className="flex-1 text-xs text-white/30">Écrire un message…</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D]">
                  <svg className="h-3.5 w-3.5 text-[#0A1628]" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                  </svg>
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ChatMockup;
