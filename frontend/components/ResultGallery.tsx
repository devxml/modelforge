// frontend/components/ResultGallery.tsx
'use client';

import Image from 'next/image';

interface ResultGalleryProps {
  images: string[];
  niche: string;
}

export default function ResultGallery({ images, niche }: ResultGalleryProps) {
  const handleDownload = async (url: string, index: number) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = blobUrl;
      a.download = `modelforge_${niche}_${index + 1}.png`;
      a.click();
      URL.revokeObjectURL(blobUrl);
    } catch {
      window.open(url, '_blank');
    }
  };

  if (!images.length) return null;

  return (
    <div className="mt-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-xl text-white">
          Generated Scenes
          <span className="ml-2 text-sm font-mono" style={{ color: 'var(--accent)' }}>
            ({images.length})
          </span>
        </h3>
        <span className="text-xs font-mono px-2 py-1 rounded" style={{ background: 'var(--surface)', color: 'var(--muted)' }}>
          {niche}
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {images.map((url, index) => (
          <div
            key={index}
            className="relative rounded-xl overflow-hidden group"
            style={{ aspectRatio: '3/4', background: 'var(--surface)' }}
          >
            <Image src={url} alt={`Generated scene ${index + 1}`} fill className="object-cover" sizes="300px" />

            {/* Hover overlay */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all flex flex-col items-center justify-end pb-4 gap-2"
              style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 60%)' }}
            >
              <button
                onClick={() => handleDownload(url, index)}
                className="px-4 py-2 rounded-lg text-xs font-mono font-medium text-white transition-all hover:scale-105"
                style={{ background: 'var(--accent)' }}
              >
                ↓ Download
              </button>
              <button
                onClick={() => window.open(url, '_blank')}
                className="px-4 py-2 rounded-lg text-xs font-mono font-medium transition-all hover:scale-105"
                style={{ background: 'rgba(255,255,255,0.1)', color: 'white' }}
              >
                ↗ Full size
              </button>
            </div>

            {/* Index badge */}
            <div
              className="absolute top-2 left-2 w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono text-white"
              style={{ background: 'rgba(0,0,0,0.6)' }}
            >
              {index + 1}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
