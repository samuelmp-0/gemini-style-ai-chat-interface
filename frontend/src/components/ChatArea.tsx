import { useEffect, useRef } from 'react';
import { BookOpen, Settings } from 'lucide-react';
import { MessageBubble } from './MessageBubble';
import { TypingIndicator } from './TypingIndicator';
import type { Message } from '../App';

interface ChatAreaProps {
  messages: Message[];
  isAiTyping: boolean;
  activeNav: 'chat' | 'history' | 'settings';
}

export function ChatArea({ messages, isAiTyping, activeNav }: ChatAreaProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isAiTyping]);

  if (activeNav === 'history') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-4 pb-32 animate-fade-in">
        <div className="text-center max-w-sm">
          <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mx-auto mb-4 border border-white/[0.06]">
            <BookOpen className="w-6 h-6 text-[oklch(0.45_0_0)]" />
          </div>
          <h2 className="text-base font-semibold text-[oklch(0.82_0_0)] mb-2">Chat History</h2>
          <p className="text-sm text-[oklch(0.45_0_0)] leading-relaxed">
            Your conversation history will appear here. Start a new chat to begin.
          </p>
        </div>
      </div>
    );
  }

  if (activeNav === 'settings') {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-4 pb-32 animate-fade-in">
        <div className="text-center max-w-sm">
          <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mx-auto mb-4 border border-white/[0.06]">
            <Settings className="w-6 h-6 text-[oklch(0.45_0_0)]" />
          </div>
          <h2 className="text-base font-semibold text-[oklch(0.82_0_0)] mb-2">Settings</h2>
          <p className="text-sm text-[oklch(0.45_0_0)] leading-relaxed">
            Customize your experience. More options coming soon.
          </p>
        </div>
      </div>
    );
  }

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center px-4 pb-36 animate-fade-in">
        <h2 className="text-4xl lg:text-5xl font-bold text-[oklch(0.93_0_0)] tracking-tight text-center">
          What can I help with?
        </h2>
      </div>
    );
  }

  return (
    <div
      ref={scrollRef}
      className="flex-1 overflow-y-auto scrollbar-thin px-4 py-6"
    >
      <div className="max-w-3xl mx-auto space-y-2">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}
        {isAiTyping && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
