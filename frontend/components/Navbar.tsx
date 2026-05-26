// frontend/components/Navbar.tsx
'use client';

import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { authAPI } from '@/lib/api';

interface NavbarProps {
  hasCharacter?: boolean;
}

export default function Navbar({ hasCharacter = false }: NavbarProps) {
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    try {
      await authAPI.logout();
      router.push('/login');
    } catch {
      router.push('/login');
    }
  };

  return (
    <nav
      className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 border-b"
      style={{ background: 'rgba(10,11,15,0.85)', backdropFilter: 'blur(12px)', borderColor: 'var(--border)' }}
    >
      <Link href="/" className="font-display text-2xl" style={{ color: 'white' }}>
        Model<span style={{ color: 'var(--accent)' }}>Forge</span>
      </Link>

      <div className="flex items-center gap-2">
        {/* Step 1 */}
        <Link
          href="/model-sheet"
          className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-mono transition-all"
          style={{
            background: pathname === '/model-sheet' ? 'rgba(232,93,74,0.1)' : 'transparent',
            border: `1px solid ${pathname === '/model-sheet' ? 'rgba(232,93,74,0.4)' : 'transparent'}`,
            color: pathname === '/model-sheet' ? 'var(--accent)' : 'var(--muted)',
          }}
        >
          <span
            className="w-5 h-5 rounded-full flex items-center justify-center text-xs"
            style={{ background: 'var(--accent)', color: 'white' }}
          >
            1
          </span>
          Model Sheet
        </Link>

        {/* Step 2 */}
        <Link
          href={hasCharacter ? '/scene-generate' : '#'}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-mono transition-all ${!hasCharacter ? 'opacity-40 cursor-not-allowed' : ''}`}
          style={{
            background: pathname === '/scene-generate' ? 'rgba(240,160,75,0.1)' : 'transparent',
            border: `1px solid ${pathname === '/scene-generate' ? 'rgba(240,160,75,0.4)' : 'transparent'}`,
            color: pathname === '/scene-generate' ? 'var(--accent2)' : 'var(--muted)',
          }}
          onClick={(e) => !hasCharacter && e.preventDefault()}
        >
          <span
            className="w-5 h-5 rounded-full flex items-center justify-center text-xs"
            style={{ background: hasCharacter ? 'var(--accent2)' : 'var(--muted)', color: 'white' }}
          >
            2
          </span>
          Scene
        </Link>

        <button
          onClick={handleLogout}
          className="ml-2 px-3 py-2 rounded-lg text-xs font-mono transition-all hover:opacity-80"
          style={{ color: 'var(--muted)', border: '1px solid var(--border)' }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
