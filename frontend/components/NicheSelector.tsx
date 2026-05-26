// frontend/components/NicheSelector.tsx
'use client';

interface Niche {
  id: string;
  label: string;
  icon: string;
  desc: string;
  color: string;
}

const NICHES: Niche[] = [
  { id: 'fashion', label: 'Fashion', icon: '👗', desc: 'Luxury editorial & designer', color: '#e85d4a' },
  { id: 'fitness', label: 'Fitness', icon: '💪', desc: 'Athletic & activewear', color: '#5bc4a8' },
  { id: 'beauty', label: 'Beauty', icon: '✨', desc: 'Skincare & beauty campaigns', color: '#f0a04b' },
  { id: 'streetwear', label: 'Streetwear', icon: '🧢', desc: 'Urban hypebeast style', color: '#6b8aff' },
  { id: 'editorial', label: 'Editorial', icon: '📸', desc: 'Avant-garde conceptual', color: '#a78bfa' },
];

interface NicheSelectorProps {
  selected: string;
  onSelect: (niche: string) => void;
}

export default function NicheSelector({ selected, onSelect }: NicheSelectorProps) {
  return (
    <div>
      <label className="block text-xs font-mono uppercase tracking-widest mb-3" style={{ color: 'var(--muted)' }}>
        Select Niche
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
        {NICHES.map((niche) => {
          const isActive = selected === niche.id;
          return (
            <button
              key={niche.id}
              type="button"
              onClick={() => onSelect(niche.id)}
              className="p-3 rounded-xl border transition-all text-left hover:scale-105"
              style={{
                background: isActive ? `${niche.color}18` : 'var(--surface)',
                borderColor: isActive ? niche.color : 'var(--border)',
                borderWidth: isActive ? '1.5px' : '1px',
              }}
            >
              <div className="text-xl mb-1">{niche.icon}</div>
              <div className="text-sm font-body font-medium text-white">{niche.label}</div>
              <div className="text-xs font-mono mt-0.5" style={{ color: 'var(--muted)' }}>
                {niche.desc}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
