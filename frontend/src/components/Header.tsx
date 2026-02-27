import { Menu, X, ChevronDown } from 'lucide-react';

interface HeaderProps {
  onMenuToggle: () => void;
  isSidebarOpen: boolean;
}

export function Header({ onMenuToggle, isSidebarOpen }: HeaderProps) {
  return (
    <header className="flex items-center justify-between px-4 py-2.5 border-b border-white/[0.06] bg-[oklch(0.155_0_0)] sticky top-0 z-10">
      <div className="flex items-center gap-2">
        {/* Mobile menu toggle */}
        <button
          onClick={onMenuToggle}
          className="lg:hidden p-2 rounded-lg text-[oklch(0.55_0_0)] hover:text-[oklch(0.82_0_0)] hover:bg-white/5 transition-colors duration-150"
          aria-label="Toggle sidebar"
        >
          {isSidebarOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>

        {/* App name with dropdown indicator */}
        <button className="flex items-center gap-1.5 px-2 py-1 rounded-lg hover:bg-white/5 transition-colors duration-150 group">
          <h1 className="text-base font-semibold text-[oklch(0.93_0_0)] tracking-tight">
            ChatAI
          </h1>
          <ChevronDown className="w-4 h-4 text-[oklch(0.55_0_0)] group-hover:text-[oklch(0.75_0_0)] transition-colors" />
        </button>
      </div>

      {/* Right side — empty to match ChatGPT minimal header */}
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-full bg-[oklch(0.28_0_0)] flex items-center justify-center text-xs font-medium text-[oklch(0.65_0_0)] border border-white/10">
          U
        </div>
      </div>
    </header>
  );
}
