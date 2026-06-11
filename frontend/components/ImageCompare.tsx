'use client';

import { useState } from 'react';
import Image from 'next/image';
import { IconClose } from '@/components/icons/Icons';

interface ImageCompareProps {
  imageA: { url: string; label: string };
  imageB: { url: string; label: string };
  onClose: () => void;
}

export default function ImageCompare({ imageA, imageB, onClose }: ImageCompareProps) {
  const [position, setPosition] = useState(50);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8 animate-fade-in"
      style={{ background: 'rgba(0, 0, 0, 0.92)', backdropFilter: 'blur(8px)' }}
      role="dialog"
      aria-modal="true"
      aria-label="Image comparison"
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-2 rounded-xl text-text-secondary hover:text-text hover:bg-white/10 transition-colors focus-ring"
        aria-label="Close comparison"
      >
        <IconClose size={24} />
      </button>

      <div className="w-full max-w-3xl">
        <h3 className="font-display text-xl text-text mb-4 text-center">Compare Variations</h3>

        <div className="relative aspect-[3/4] rounded-2xl overflow-hidden select-none">
          <Image src={imageB.url} alt={imageB.label} fill className="object-cover" sizes="600px" />

          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <Image src={imageA.url} alt={imageA.label} fill className="object-cover" sizes="600px" />
          </div>

          <div
            className="absolute top-0 bottom-0 w-0.5 bg-white shadow-lg pointer-events-none"
            style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-xl flex items-center justify-center">
              <div className="flex gap-0.5">
                <div className="w-0.5 h-4 bg-gray-400 rounded" />
                <div className="w-0.5 h-4 bg-gray-400 rounded" />
              </div>
            </div>
          </div>

          <span className="absolute top-4 left-4 px-2 py-1 rounded-lg bg-black/60 backdrop-blur text-xs font-mono text-white">
            {imageA.label}
          </span>
          <span className="absolute top-4 right-4 px-2 py-1 rounded-lg bg-black/60 backdrop-blur text-xs font-mono text-white">
            {imageB.label}
          </span>
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="w-full mt-4 accent-accent cursor-col-resize"
          aria-label="Comparison slider"
        />
      </div>
    </div>
  );
}
