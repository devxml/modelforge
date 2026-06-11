'use client';

import { useState } from 'react';
import Image from 'next/image';
import ImageLightbox from '@/components/ImageLightbox';
import ImageCompare from '@/components/ImageCompare';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { IconDownload, IconExpand, IconCompare, IconCheck, IconHeart, IconRefresh } from '@/components/icons/Icons';
import { useToast } from '@/components/Toast';

interface ResultGalleryProps {
  images: string[];
  niche: string;
  onRegenerate?: () => void;
}

export default function ResultGallery({ images, niche, onRegenerate }: ResultGalleryProps) {
  const { toast } = useToast();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [compareMode, setCompareMode] = useState(false);
  const [selectedForCompare, setSelectedForCompare] = useState<number[]>([]);
  const [favorites, setFavorites] = useState<number[]>([]);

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
      toast('Image downloaded', 'success');
    } catch {
      window.open(url, '_blank');
    }
  };

  const toggleFavorite = (index: number) => {
    setFavorites((current) => current.includes(index) ? current.filter((item) => item !== index) : [...current, index]);
  };

  const handleDownloadAll = async () => {
    for (let i = 0; i < images.length; i++) {
      await handleDownload(images[i], i);
    }
    toast('All images downloaded', 'success');
  };

  const toggleCompareSelect = (index: number) => {
    setSelectedForCompare((prev) => {
      if (prev.includes(index)) return prev.filter((i) => i !== index);
      if (prev.length >= 2) return [prev[1], index];
      return [...prev, index];
    });
  };

  if (!images.length) return null;

  return (
    <section className="animate-fade-up">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="font-display text-2xl font-semibold text-text">
            Generated Scenes
          </h3>
          <p className="text-sm text-text-muted mt-1">
            {images.length} variations · identity locked across all outputs
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Badge variant="accent" className="capitalize">{niche}</Badge>
          <Button
            variant={compareMode ? 'primary' : 'secondary'}
            size="sm"
            onClick={() => {
              setCompareMode(!compareMode);
              setSelectedForCompare([]);
            }}
          >
            <IconCompare size={14} />
            {compareMode ? 'Exit Compare' : 'Compare'}
          </Button>
          <Button variant="secondary" size="sm" onClick={handleDownloadAll}>
            <IconDownload size={14} />
            Download All
          </Button>
          {onRegenerate && (
            <Button variant="secondary" size="sm" onClick={onRegenerate}>
              <IconRefresh size={14} />
              Regenerate
            </Button>
          )}
        </div>
      </div>

      {compareMode && (
        <div className="mb-4 px-4 py-3 rounded-xl border border-accent/20 bg-accent/5 text-sm text-text-secondary">
          Select 2 images to compare side by side. {selectedForCompare.length}/2 selected.
          {selectedForCompare.length === 2 && (
            <button
              onClick={() => setCompareMode(true)}
              className="ml-2 text-accent hover:underline"
            >
              View comparison
            </button>
          )}
        </div>
      )}

      {/* Gallery grid */}
      <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4">
        {images.map((url, index) => {
          const isSelected = selectedForCompare.includes(index);
          const isFavorite = favorites.includes(index);

          return (
            <div
              key={index}
              className={`
                group relative mb-4 break-inside-avoid rounded-2xl overflow-hidden transition-all duration-300
                ${compareMode && isSelected ? 'ring-2 ring-accent ring-offset-2 ring-offset-bg' : ''}
                ${compareMode ? 'cursor-pointer' : ''}
              `}
              style={{ aspectRatio: index % 3 === 1 ? '4/5' : '3/4' }}
              onClick={() => compareMode && toggleCompareSelect(index)}
            >
              <Image
                src={url}
                alt={`Generated scene ${index + 1}`}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
                sizes="(max-width:768px) 50vw, 25vw"
              />

              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Compare selection indicator */}
              {compareMode && (
                <div
                  className={`
                    absolute top-3 right-3 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all
                    ${isSelected ? 'bg-accent border-accent' : 'border-white/50 bg-black/30'}
                  `}
                >
                  {isSelected && <IconCheck size={14} className="text-white" />}
                </div>
              )}

              {/* Index badge */}
              <div className="absolute top-3 left-3 px-2 py-1 rounded-lg bg-black/50 backdrop-blur-sm text-xs font-mono text-white">
                #{index + 1}
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleFavorite(index);
                }}
                className={`absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 backdrop-blur transition ${
                  isFavorite ? 'bg-error/80 text-white' : 'bg-black/45 text-white hover:bg-white/15'
                }`}
                aria-label={isFavorite ? 'Remove favorite' : 'Favorite image'}
              >
                <IconHeart size={15} className={isFavorite ? 'fill-current' : ''} />
              </button>

              {/* Action buttons */}
              {!compareMode && (
                <div className="absolute inset-x-0 bottom-0 p-4 flex gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDownload(url, index);
                    }}
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 backdrop-blur-sm text-white text-xs font-medium hover:bg-white/20 transition-colors focus-ring"
                  >
                    <IconDownload size={14} />
                    Save
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightboxIndex(index);
                    }}
                    className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-accent text-white text-xs font-medium hover:brightness-110 transition-all focus-ring"
                  >
                    <IconExpand size={14} />
                    View
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <ImageLightbox
          images={images}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
          onDownload={handleDownload}
          niche={niche}
        />
      )}

      {/* Compare modal */}
      {selectedForCompare.length === 2 && compareMode && (
        <ImageCompare
          imageA={{ url: images[selectedForCompare[0]], label: `Variation ${selectedForCompare[0] + 1}` }}
          imageB={{ url: images[selectedForCompare[1]], label: `Variation ${selectedForCompare[1] + 1}` }}
          onClose={() => {
            setSelectedForCompare([]);
            setCompareMode(false);
          }}
        />
      )}
    </section>
  );
}
