// frontend/components/ViewSlot.tsx
'use client';

import { useState, useCallback } from 'react';
import Image from 'next/image';

interface ViewSlotProps {
  label: string;       // "Front View", "Back View" etc
  fieldName: string;   // "frontView", "backView" etc
  icon: string;        // emoji icon
  onFileSelect: (fieldName: string, file: File) => void;
  existingUrl?: string;
}

export default function ViewSlot({ label, fieldName, icon, onFileSelect, existingUrl }: ViewSlotProps) {
  const [preview, setPreview] = useState<string | null>(existingUrl || null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith('image/')) return;
      const url = URL.createObjectURL(file);
      setPreview(url);
      onFileSelect(fieldName, file);
    },
    [fieldName, onFileSelect]
  );

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <div
      className={`relative rounded-xl border-2 border-dashed transition-all overflow-hidden ${isDragging ? 'drag-active' : ''}`}
      style={{
        borderColor: preview ? 'var(--accent)' : 'var(--border2, #252c3f)',
        background: preview ? 'transparent' : 'var(--surface)',
        aspectRatio: '3/4',
      }}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
    >
      <input
        type="file"
        accept="image/jpeg,image/jpg,image/png,image/webp"
        onChange={handleChange}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
      />

      {preview ? (
        <>
          <Image src={preview} alt={label} fill className="object-cover" sizes="300px" />
          <div className="absolute inset-0 bg-black bg-opacity-0 hover:bg-opacity-40 transition-all flex items-center justify-center">
            <span className="opacity-0 hover:opacity-100 text-white text-sm font-mono">Change</span>
          </div>
          {/* Label badge */}
          <div
            className="absolute bottom-2 left-2 px-2 py-1 rounded text-xs font-mono"
            style={{ background: 'var(--accent)', color: 'white' }}
          >
            {label}
          </div>
        </>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4">
          <div className="text-3xl">{icon}</div>
          <div className="text-sm font-body font-medium text-white">{label}</div>
          <div className="text-xs font-mono text-center" style={{ color: 'var(--muted)' }}>
            Drop image or click to upload
          </div>
          <div className="text-xs font-mono" style={{ color: 'var(--muted)' }}>
            JPG · PNG · WebP · max 5MB
          </div>
        </div>
      )}
    </div>
  );
}
