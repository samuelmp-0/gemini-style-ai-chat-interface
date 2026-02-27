import { Sparkles, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Message } from '../App';

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.sender === 'user';

  return (
    <div
      className={cn(
        'flex gap-3 animate-fade-in',
        isUser ? 'flex-row-reverse' : 'flex-row'
      )}
    >
      {/* Avatar */}
      <div
        className={cn(
          'flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center mt-0.5',
          isUser
            ? 'bg-surface-3 border border-border'
            : 'gemini-gradient-border'
        )}
      >
        {isUser ? (
          <User className="w-4 h-4 text-muted-foreground" />
        ) : (
          <Sparkles className="w-4 h-4 text-white" />
        )}
      </div>

      {/* Bubble */}
      <div
        className={cn(
          'max-w-[75%] sm:max-w-[70%] px-4 py-3 rounded-2xl text-sm leading-relaxed',
          isUser
            ? 'bg-surface-3 text-foreground rounded-tr-sm border border-border'
            : 'bg-surface-2 text-foreground rounded-tl-sm border border-border'
        )}
      >
        {!isUser && (
          <div className="flex items-center gap-1.5 mb-1.5">
            <span className="text-xs font-semibold gemini-gradient">Gemini</span>
          </div>
        )}
        <p className="whitespace-pre-wrap break-words">{message.text}</p>
        <p className={cn(
          'text-xs mt-1.5',
          isUser ? 'text-right text-muted-foreground/60' : 'text-muted-foreground/60'
        )}>
          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </div>
  );
}
