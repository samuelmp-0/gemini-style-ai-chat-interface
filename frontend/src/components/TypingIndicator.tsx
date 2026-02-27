import { Sparkles } from 'lucide-react';

export function TypingIndicator() {
  return (
    <div className="flex gap-3 animate-fade-in">
      {/* Avatar */}
      <div className="flex-shrink-0 w-8 h-8 rounded-full gemini-gradient-border flex items-center justify-center mt-0.5">
        <Sparkles className="w-4 h-4 text-white" />
      </div>

      {/* Typing bubble */}
      <div className="px-4 py-3 rounded-2xl rounded-tl-sm bg-surface-2 border border-border">
        <div className="flex items-center gap-1.5 mb-1.5">
          <span className="text-xs font-semibold gemini-gradient">Gemini</span>
        </div>
        <div className="flex items-center gap-1 h-4">
          <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-typing-1" />
          <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-typing-2" />
          <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground animate-typing-3" />
        </div>
      </div>
    </div>
  );
}
