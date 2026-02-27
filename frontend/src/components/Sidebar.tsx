import { PlusSquare, Search, Settings, X, User } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SidebarProps {
  isOpen: boolean;
  activeNav: 'chat' | 'history' | 'settings';
  onNewChat: () => void;
  onNavChange: (nav: 'chat' | 'history' | 'settings') => void;
  onClose: () => void;
  messageCount: number;
}

const navItems = [
  { id: 'chat' as const, label: 'New chat', icon: PlusSquare },
  { id: 'history' as const, label: 'Search chats', icon: Search },
  { id: 'settings' as const, label: 'Settings', icon: Settings },
];

export function Sidebar({ isOpen, activeNav, onNewChat, onNavChange, onClose, messageCount }: SidebarProps) {
  const handleNavClick = (id: 'chat' | 'history' | 'settings') => {
    if (id === 'chat') {
      onNewChat();
    } else {
      onNavChange(id);
    }
  };

  return (
    <aside
      className={cn(
        'fixed lg:relative z-30 flex flex-col h-full w-[260px] bg-[oklch(0.155_0_0)] border-r border-white/[0.06]',
        'transition-transform duration-300 ease-in-out',
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      )}
    >
      {/* Mobile close button */}
      <div className="flex items-center justify-end px-3 pt-3 lg:hidden">
        <button
          onClick={onClose}
          className="p-1.5 rounded-md text-[oklch(0.55_0_0)] hover:text-[oklch(0.82_0_0)] hover:bg-white/5 transition-colors"
          aria-label="Close sidebar"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Navigation items */}
      <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto scrollbar-thin">
        {navItems.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => handleNavClick(id)}
            className={cn(
              'w-full flex items-center gap-3 px-3 h-11 rounded-lg text-sm font-normal',
              'transition-colors duration-150 ease-in-out',
              activeNav === id && id !== 'chat'
                ? 'bg-white/10 text-[oklch(0.93_0_0)]'
                : 'text-[oklch(0.82_0_0)] hover:bg-white/5 hover:text-[oklch(0.93_0_0)]'
            )}
          >
            <Icon className="w-[18px] h-[18px] flex-shrink-0 opacity-80" />
            <span>{label}</span>
            {id === 'history' && messageCount > 0 && (
              <span className="ml-auto text-xs bg-white/10 text-[oklch(0.55_0_0)] px-1.5 py-0.5 rounded-full">
                {messageCount}
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* User profile row pinned to bottom */}
      <div className="px-2 py-3 border-t border-white/[0.06] space-y-1">
        <div className="flex items-center gap-3 px-3 h-11 rounded-lg text-sm text-[oklch(0.82_0_0)] hover:bg-white/5 hover:text-[oklch(0.93_0_0)] transition-colors duration-150 cursor-pointer">
          <div className="w-[18px] h-[18px] rounded-full bg-[oklch(0.35_0_0)] flex items-center justify-center flex-shrink-0">
            <User className="w-3 h-3 text-[oklch(0.65_0_0)]" />
          </div>
          <span className="truncate">User</span>
        </div>
        {/* Attribution */}
        <p className="text-xs text-[oklch(0.38_0_0)] text-center px-3 pb-1">
          Built with{' '}
          <span className="text-red-500/70">♥</span>{' '}
          using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== 'undefined' ? window.location.hostname : 'chatgpt-style-ui')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[oklch(0.55_0_0)] hover:text-[oklch(0.75_0_0)] underline transition-colors"
          >
            caffeine.ai
          </a>
        </p>
      </div>
    </aside>
  );
}
