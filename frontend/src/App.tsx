import { useState, useCallback } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { ChatArea } from './components/ChatArea';
import { InputBox } from './components/InputBox';

export interface Message {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: Date;
}

const AI_RESPONSES = [
  "I'm here to help! That's a great question. Let me think through this carefully for you.",
  "Interesting! Based on what you've shared, I can offer a few perspectives on this topic.",
  "Great point! Here's what I know about that subject — it's quite fascinating when you dig into the details.",
  "I understand what you're asking. Let me break this down step by step to make it clearer.",
  "That's a thoughtful question! There are several ways to approach this, and I'll walk you through the most relevant ones.",
  "Sure! I'd be happy to help with that. Here's a comprehensive overview of what you need to know.",
  "Absolutely! This is something I can definitely assist with. Let me provide you with a detailed response.",
];

function getAIResponse(): string {
  return AI_RESPONSES[Math.floor(Math.random() * AI_RESPONSES.length)];
}

export default function App() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [activeNav, setActiveNav] = useState<'chat' | 'history' | 'settings'>('chat');

  const handleNewChat = useCallback(() => {
    setMessages([]);
    setActiveNav('chat');
    setIsSidebarOpen(false);
  }, []);

  const handleSendMessage = useCallback((text: string) => {
    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setIsAiTyping(true);

    const delay = 800 + Math.random() * 800;
    setTimeout(() => {
      const aiMessage: Message = {
        id: `ai-${Date.now()}`,
        sender: 'ai',
        text: getAIResponse(),
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsAiTyping(false);
    }, delay);
  }, []);

  return (
    <div className="flex h-screen bg-background overflow-hidden dark">
      {/* Mobile sidebar overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black/60 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar — always visible on desktop, slide-in on mobile */}
      <Sidebar
        isOpen={isSidebarOpen}
        activeNav={activeNav}
        onNewChat={handleNewChat}
        onNavChange={(nav) => {
          setActiveNav(nav);
          setIsSidebarOpen(false);
        }}
        onClose={() => setIsSidebarOpen(false)}
        messageCount={messages.filter(m => m.sender === 'user').length}
      />

      {/* Main content */}
      <div className="flex flex-col flex-1 min-w-0 h-full">
        <Header
          onMenuToggle={() => setIsSidebarOpen(prev => !prev)}
          isSidebarOpen={isSidebarOpen}
        />

        <main className="flex flex-col flex-1 min-h-0 relative">
          <ChatArea
            messages={messages}
            isAiTyping={isAiTyping}
            activeNav={activeNav}
          />
          <InputBox
            onSend={handleSendMessage}
            disabled={isAiTyping}
          />
        </main>
      </div>
    </div>
  );
}
