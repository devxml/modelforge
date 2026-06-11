'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { authAPI } from '@/lib/api';
import { useToast } from '@/components/Toast';
import {
  IconLayers,
  IconSparkles,
  IconLogout,
  IconMenu,
  IconClose,
  IconUser,
  IconCamera,
  IconImage,
} from '@/components/icons/Icons';

interface AppShellProps {
  children: React.ReactNode;
  hasCharacter?: boolean;
}

const NAV_ITEMS = [
  {
    href: '/onboarding',
    label: 'How it Works',
    description: 'Understand the flow',
    icon: IconCamera,
    step: 1,
    requiresCharacter: false,
  },
  {
    href: '/upload',
    label: 'Upload',
    description: 'Upload reference views',
    icon: IconLayers,
    step: 2,
    requiresCharacter: false,
  },
  {
    href: '/generate',
    label: 'Generate',
    description: 'Prompt new images',
    icon: IconSparkles,
    step: 3,
    requiresCharacter: true,
  },
  {
    href: '/results',
    label: 'Results',
    description: 'Gallery and compare',
    icon: IconImage,
    step: 4,
    requiresCharacter: true,
  },
];

interface SidebarContentProps {
  pathname: string;
  hasCharacter: boolean;
  onNavigate: () => void;
  onLogout: () => void;
}

function SidebarContent({ pathname, hasCharacter, onNavigate, onLogout }: SidebarContentProps) {
  return (
    <>
      <div className="p-6 border-b border-border">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center shadow-lg shadow-accent/20">
            <IconSparkles size={16} className="text-white" />
          </div>
          <span className="font-display font-semibold text-lg text-text group-hover:text-white transition-colors">
            Model<span className="gradient-text">Forge</span>
          </span>
        </Link>
      </div>

      <nav className="flex-1 p-4 space-y-1" aria-label="Main navigation">
        <p className="px-3 mb-3 text-[10px] font-mono uppercase tracking-widest text-text-muted">
          Product Flow
        </p>
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const isDisabled = item.requiresCharacter && !hasCharacter;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={isDisabled ? '#' : item.href}
              onClick={(e) => {
                if (isDisabled) e.preventDefault();
                onNavigate();
              }}
              className={`
                flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group
                ${isActive ? 'bg-accent/10 border border-accent/20' : 'hover:bg-white/5 border border-transparent'}
                ${isDisabled ? 'opacity-40 cursor-not-allowed' : ''}
              `}
              aria-current={isActive ? 'page' : undefined}
              aria-disabled={isDisabled}
            >
              <div
                className={`
                  w-9 h-9 rounded-lg flex items-center justify-center transition-colors
                  ${isActive ? 'bg-accent/20 text-accent' : 'bg-surface-2 text-text-muted group-hover:text-text-secondary'}
                `}
              >
                <Icon size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-medium ${isActive ? 'text-text' : 'text-text-secondary'}`}>
                  {item.label}
                </p>
                <p className="text-xs text-text-muted truncate">{item.description}</p>
              </div>
              <span
                className={`
                  text-[10px] font-mono px-1.5 py-0.5 rounded
                  ${isActive ? 'bg-accent/20 text-accent' : 'bg-surface-2 text-text-muted'}
                `}
              >
                {item.step}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <button
          onClick={onLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-text-muted hover:text-text hover:bg-white/5 transition-all focus-ring"
        >
          <IconLogout size={18} />
          <span className="text-sm font-body">Sign out</span>
        </button>
      </div>
    </>
  );
}

export default function AppShell({ children, hasCharacter = false }: AppShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await authAPI.logout();
      toast('Signed out successfully', 'success');
      router.push('/login');
    } catch {
      router.push('/login');
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-border bg-bg-elevated fixed inset-y-0 left-0 z-40">
        <SidebarContent pathname={pathname} hasCharacter={hasCharacter} onNavigate={() => setMobileOpen(false)} onLogout={handleLogout} />
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black/60 backdrop-blur-sm animate-fade-in"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Mobile sidebar */}
      <aside
        className={`
          lg:hidden fixed inset-y-0 left-0 z-50 w-72 flex flex-col bg-bg-elevated border-r border-border
          transition-transform duration-300 ease-out
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-5 right-4 p-2 text-text-muted hover:text-text focus-ring rounded-lg"
          aria-label="Close menu"
        >
          <IconClose size={20} />
        </button>
        <SidebarContent pathname={pathname} hasCharacter={hasCharacter} onNavigate={() => setMobileOpen(false)} onLogout={handleLogout} />
      </aside>

      {/* Main content */}
      <div className="flex-1 lg:ml-64 flex flex-col min-h-screen">
        {/* Mobile header */}
        <header className="lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 glass border-b border-border">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-2 text-text-secondary hover:text-text focus-ring rounded-lg"
            aria-label="Open menu"
          >
            <IconMenu size={20} />
          </button>
          <Link href="/" className="font-display font-semibold text-text">
            Model<span className="gradient-text">Forge</span>
          </Link>
          <div className="w-9 h-9 rounded-full bg-surface-2 flex items-center justify-center text-text-muted">
            <IconUser size={16} />
          </div>
        </header>

        <main className="flex-1 mesh-bg">{children}</main>
      </div>
    </div>
  );
}
