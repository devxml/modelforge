'use client';

import { useState, useCallback } from 'react';
import Image from 'next/image';
import { IconUpload, IconImage, IconCheck } from '@/components/icons/Icons';
import ProgressBar from '@/components/ui/ProgressBar';

interface ViewSlotProps {
  label: string;
  fieldName: string;
  direction: 'front' | 'back' | 'left' | 'right';
  onFileSelect: (fieldName: string, file: File) => void;
  existingUrl?: string;
  isUploading?: boolean;
  uploadProgress?: number;
}

const DIRECTION_LABELS = {
  front: 'Facing camera',
  back: 'Facing away',
  left: 'Left profile',
  right: 'Right profile',
};

export default function ViewSlot({
  label,
  fieldName,
  direction,
  onFileSelect,
  existingUrl,
  isUploading,
  uploadProgress = 0,
}: ViewSlotProps) {
  const [preview, setPreview] = useState<string | null>(existingUrl || null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');
  const [fileName, setFileName] = useState('');

  const validateAndSet = useCallback(
    (file: File) => {
      setError('');
      if (!file.type.startsWith('image/')) {
        setError('Please upload an image file');
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setError('File must be under 5MB');
        return;
      }
      const url = URL.createObjectURL(file);
      setPreview(url);
      setFileName(file.name);
      onFileSelect(fieldName, file);
    },
    [fieldName, onFileSelect]
  );

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) validateAndSet(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) validateAndSet(file);
  };

  const hasImage = !!preview;

  return (
    <div className="flex flex-col gap-2">
      <div
        className={`
          group relative rounded-2xl border-2 border-dashed transition-all duration-300 overflow-hidden
          ${isDragging ? 'drag-active scale-[1.02]' : ''}
          ${hasImage ? 'border-accent/40 bg-surface' : 'border-border hover:border-border-hover bg-surface/50'}
          ${error ? 'border-error/50' : ''}
        `}
        style={{ aspectRatio: '3/4' }}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <input
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/webp"
          onChange={handleChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
          aria-label={`Upload ${label}`}
        />

        {hasImage ? (
          <>
            <Image src={preview} alt={label} fill className="object-cover" sizes="(max-width:768px) 50vw, 25vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
              <div className="px-4 py-2 rounded-xl glass text-sm font-medium text-white flex items-center gap-2">
                <IconUpload size={16} />
                Replace image
              </div>
            </div>
            <div className="absolute top-3 left-3">
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-success/20 backdrop-blur-sm border border-success/30 text-success text-xs font-mono">
                <IconCheck size={12} />
                Ready
              </span>
            </div>
            {fileName && (
              <div className="absolute bottom-12 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-xs text-white/80 truncate font-mono">{fileName}</p>
              </div>
            )}
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
            <div
              className={`
                w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300
                ${isDragging ? 'bg-accent/20 text-accent scale-110' : 'bg-surface-2 text-text-muted group-hover:bg-accent/10 group-hover:text-accent'}
              `}
            >
              {isDragging ? <IconUpload size={24} /> : <IconImage size={24} />}
            </div>
            <div>
              <p className="text-sm font-medium text-text mb-1">{label}</p>
              <p className="text-xs text-text-muted">{DIRECTION_LABELS[direction]}</p>
            </div>
            <p className="text-[11px] font-mono text-text-muted">
              Drop or click · JPG, PNG, WebP · 5MB max
            </p>
          </div>
        )}

        {isUploading && (
          <div className="absolute inset-x-0 bottom-0 p-3 bg-black/60 backdrop-blur-sm">
            <ProgressBar value={uploadProgress} indeterminate={uploadProgress === 0} />
          </div>
        )}
      </div>

      <div className="flex items-center justify-between px-1">
        <span className="text-xs font-mono uppercase tracking-wider text-text-muted">{label}</span>
        {error && <span className="text-xs text-error">{error}</span>}
      </div>
    </div>
  );
}
