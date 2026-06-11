'use client';

interface Niche {
  id: string;
  label: string;
  desc: string;
  gradient: string;
}

const NICHES: Niche[] = [
  { id: 'fashion', label: 'Fashion', desc: 'Luxury editorial', gradient: 'from-rose-500 to-pink-600' },
  { id: 'fitness', label: 'Fitness', desc: 'Athletic wear', gradient: 'from-emerald-500 to-teal-600' },
  { id: 'beauty', label: 'Beauty', desc: 'Skincare campaigns', gradient: 'from-amber-400 to-orange-500' },
  { id: 'streetwear', label: 'Streetwear', desc: 'Urban style', gradient: 'from-blue-500 to-indigo-600' },
  { id: 'editorial', label: 'Editorial', desc: 'Avant-garde', gradient: 'from-violet-500 to-purple-600' },
];

interface NicheSelectorProps {
  selected: string;
  onSelect: (niche: string) => void;
}

export default function NicheSelector({ selected, onSelect }: NicheSelectorProps) {
  return (
    <div>
      <label className="block text-xs font-mono uppercase tracking-widest text-text-muted mb-3">
        Creative Niche
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2" role="radiogroup" aria-label="Select niche">
        {NICHES.map((niche) => {
          const isActive = selected === niche.id;
          return (
            <button
              key={niche.id}
              type="button"
              role="radio"
              aria-checked={isActive}
              onClick={() => onSelect(niche.id)}
              className={`
                relative p-4 rounded-xl border text-left transition-all duration-200 focus-ring
                ${isActive
                  ? 'border-accent/50 bg-accent/5 shadow-lg shadow-accent/10 scale-[1.02]'
                  : 'border-border bg-surface hover:border-border-hover hover:bg-surface-2'
                }
              `}
            >
              {isActive && (
                <div className={`absolute inset-x-0 top-0 h-0.5 rounded-t-xl bg-gradient-to-r ${niche.gradient}`} />
              )}
              <div
                className={`w-8 h-8 rounded-lg mb-3 bg-gradient-to-br ${niche.gradient} opacity-80`}
                aria-hidden="true"
              />
              <p className="text-sm font-medium text-text">{niche.label}</p>
              <p className="text-xs text-text-muted mt-0.5">{niche.desc}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
