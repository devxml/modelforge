'use client';

import { useEffect, useCallback } from 'react';
import Image from 'next/image';
import { IconClose, IconChevronLeft, IconChevronRight, IconDownload } from '@/components/icons/Icons';
import Button from '@/components/ui/Button';

interface ImageLightboxProps {
  images: string[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
  onDownload: (url: string, index: number) => void;
  niche: string;
}

export default function ImageLightbox({
  images,
  currentIndex,
  onClose,
  onNavigate,
  onDownload,
  niche,
}: ImageLightboxProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && currentIndex > 0) onNavigate(currentIndex - 1);
      if (e.key === 'ArrowRight' && currentIndex < images.length - 1) onNavigate(currentIndex + 1);
    },
    [currentIndex, images.length, onClose, onNavigate]
  );

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center animate-fade-in"
      style={{ background: 'rgba(0, 0, 0, 0.92)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Image preview"
    >
      <button
        onClick={onClose}
        className="absolute top-6 right-6 p-2 rounded-xl text-text-secondary hover:text-text hover:bg-white/10 transition-colors focus-ring z-10"
        aria-label="Close preview"
      >
        <IconClose size={24} />
      </button>

      {currentIndex > 0 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNavigate(currentIndex - 1);
          }}
          className="absolute left-4 md:left-8 p-3 rounded-xl glass text-text hover:text-white transition-colors focus-ring z-10"
          aria-label="Previous image"
        >
          <IconChevronLeft size={24} />
        </button>
      )}

      {currentIndex < images.length - 1 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNavigate(currentIndex + 1);
          }}
          className="absolute right-4 md:right-8 p-3 rounded-xl glass text-text hover:text-white transition-colors focus-ring z-10"
          aria-label="Next image"
        >
          <IconChevronRight size={24} />
        </button>
      )}

      <div
        className="relative w-full max-w-4xl max-h-[85vh] mx-16 animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[3/4] max-h-[75vh] rounded-2xl overflow-hidden">
          <Image
            src={images[currentIndex]}
            alt={`Generated scene ${currentIndex + 1}`}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 800px"
            priority
          />
        </div>

        <div className="flex items-center justify-between mt-4 px-2">
          <div>
            <p className="text-sm font-mono text-text-muted">
              {currentIndex + 1} of {images.length}
            </p>
            <p className="text-xs text-text-muted capitalize">{niche} · ModelForge</p>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onDownload(images[currentIndex], currentIndex)}
          >
            <IconDownload size={16} />
            Download
          </Button>
        </div>
      </div>
    </div>
  );
}
