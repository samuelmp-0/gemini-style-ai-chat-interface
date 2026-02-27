import { useState, useRef, useCallback, KeyboardEvent } from 'react';
import { ArrowUp, Mic, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';

interface InputBoxProps {
  onSend: (text: string) => void;
  disabled?: boolean;
}

export function InputBox({ onSend, disabled = false }: InputBoxProps) {
  const [value, setValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = useCallback(() => {
    const trimmed = value.trim();
    if (!trimmed || disabled) return;
    onSend(trimmed);
    setValue('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  }, [value, disabled, onSend]);

  const handleKeyDown = useCallback((e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }, [handleSend]);

  const handleInput = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, []);

  const canSend = value.trim().length > 0 && !disabled;

  return (
    <div className="sticky bottom-0 px-4 pb-5 pt-3 bg-gradient-to-t from-[oklch(0.155_0_0)] via-[oklch(0.155_0_0/0.97)] to-transparent">
      <div className="max-w-3xl mx-auto">
        {/* Pill-shaped input container */}
        <div
          className={cn(
            'flex items-center gap-2 px-3 py-2.5 rounded-[28px] border transition-all duration-200',
            'bg-[oklch(0.21_0_0)]',
            disabled
              ? 'border-white/[0.06] opacity-70'
              : 'border-white/[0.08] hover:border-white/[0.12] focus-within:border-white/[0.15]'
          )}
        >
          {/* Plus / attachment button */}
          <button
            type="button"
            disabled={disabled}
            className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full text-[oklch(0.65_0_0)] hover:text-[oklch(0.82_0_0)] hover:bg-white/5 transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Attach or add"
          >
            <Plus className="w-5 h-5" />
          </button>

          {/* Textarea */}
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={handleKeyDown}
            onInput={handleInput}
            disabled={disabled}
            placeholder="Ask anything"
            rows={1}
            className={cn(
              'flex-1 bg-transparent text-[oklch(0.93_0_0)] text-sm resize-none outline-none',
              'placeholder:text-[oklch(0.42_0_0)] leading-relaxed',
              'scrollbar-thin max-h-40 py-1',
              'disabled:cursor-not-allowed'
            )}
          />

          {/* Mic button */}
          <button
            type="button"
            disabled={disabled}
            className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full text-[oklch(0.65_0_0)] hover:text-[oklch(0.82_0_0)] hover:bg-white/5 transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Voice input"
          >
            <Mic className="w-[18px] h-[18px]" />
          </button>

          {/* Send button — circular, activates when text is present */}
          <button
            type="button"
            onClick={handleSend}
            disabled={!canSend}
            className={cn(
              'flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full transition-all duration-150',
              canSend
                ? 'bg-[oklch(0.82_0_0)] text-[oklch(0.13_0_0)] hover:bg-[oklch(0.93_0_0)] active:scale-95'
                : 'bg-[oklch(0.26_0_0)] text-[oklch(0.38_0_0)] cursor-not-allowed'
            )}
            aria-label="Send message"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* Hint text */}
        <p className="text-center text-xs text-[oklch(0.35_0_0)] mt-2.5">
          Press{' '}
          <kbd className="px-1 py-0.5 rounded bg-white/5 text-[oklch(0.42_0_0)] text-xs font-mono">Enter</kbd>{' '}
          to send &nbsp;·&nbsp;{' '}
          <kbd className="px-1 py-0.5 rounded bg-white/5 text-[oklch(0.42_0_0)] text-xs font-mono">Shift+Enter</kbd>{' '}
          for new line
        </p>
      </div>
    </div>
  );
}
