'use client';

import { useCallback, useState } from 'react';
import Image from 'next/image';
import Button from '@/components/ui/Button';
import ProgressBar from '@/components/ui/ProgressBar';
import { IconCheck, IconClose, IconImage, IconUpload } from '@/components/icons/Icons';

interface UploadCardProps {
  label: string;
  fieldName: string;
  direction: string;
  file?: File;
  progress?: number;
  uploading?: boolean;
  onFileChange: (fieldName: string, file: File) => void;
  onRemove: (fieldName: string) => void;
}

export default function UploadCard({
  label,
  fieldName,
  direction,
  file,
  progress = 0,
  uploading = false,
  onFileChange,
  onRemove,
}: UploadCardProps) {
  const [preview, setPreview] = useState('');
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState('');

  const validate = useCallback((nextFile: File) => {
    setError('');
    if (!nextFile.type.startsWith('image/')) {
      setError('Use JPG, PNG, or WebP');
      return false;
    }
    if (nextFile.size > 5 * 1024 * 1024) {
      setError('Max file size is 5MB');
      return false;
    }
    return true;
  }, []);

  const selectFile = useCallback((nextFile?: File) => {
    if (!nextFile || !validate(nextFile)) return;
    if (preview) URL.revokeObjectURL(preview);
    setPreview(URL.createObjectURL(nextFile));
    onFileChange(fieldName, nextFile);
  }, [fieldName, onFileChange, preview, validate]);

  return (
    <div className="group">
      <div
        className={`relative aspect-[4/5] overflow-hidden rounded-2xl border transition duration-300 ${
          dragging ? 'drag-active scale-[1.01]' : ''
        } ${preview ? 'border-accent/40 bg-surface' : 'border-dashed border-border bg-white/[0.025] hover:border-border-hover'} ${
          error ? 'border-error/50' : ''
        }`}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          selectFile(event.dataTransfer.files[0]);
        }}
      >
        <input
          aria-label={`Upload ${label}`}
          type="file"
          accept="image/jpeg,image/jpg,image/png,image/webp"
          className="absolute inset-0 z-10 h-full w-full cursor-pointer opacity-0"
          onChange={(event) => selectFile(event.target.files?.[0])}
        />

        {preview ? (
          <>
            <Image src={preview} alt={label} fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-0 transition group-hover:opacity-100" />
            <div className="absolute left-3 top-3 z-20 inline-flex items-center gap-1.5 rounded-lg border border-success/30 bg-success/20 px-2 py-1 text-xs font-mono text-success backdrop-blur">
              <IconCheck size={12} />
              Ready
            </div>
            <div className="absolute inset-x-3 bottom-3 z-20 flex gap-2 opacity-0 transition group-hover:opacity-100">
              <Button variant="secondary" size="sm" className="flex-1 bg-black/40 text-white">
                <IconUpload size={14} />
                Replace
              </Button>
              <button
                type="button"
                className="relative z-30 flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-black/50 text-white transition hover:bg-error/80"
                onClick={(event) => {
                  event.preventDefault();
                  event.stopPropagation();
                  if (preview) URL.revokeObjectURL(preview);
                  setPreview('');
                  onRemove(fieldName);
                }}
                aria-label={`Remove ${label}`}
              >
                <IconClose size={14} />
              </button>
            </div>
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-2 text-text-muted transition group-hover:bg-accent/10 group-hover:text-accent">
              {dragging ? <IconUpload size={24} /> : <IconImage size={24} />}
            </div>
            <p className="text-sm font-semibold text-text">{label}</p>
            <p className="mt-1 text-xs text-text-muted">{direction}</p>
            <p className="mt-5 text-[11px] font-mono uppercase tracking-wider text-text-muted">
              Drop or browse
            </p>
          </div>
        )}

        {uploading && (
          <div className="absolute inset-x-0 bottom-0 z-30 bg-black/70 p-3 backdrop-blur">
            <ProgressBar value={progress} indeterminate={progress === 0} />
          </div>
        )}
      </div>
      <div className="mt-3 flex items-start justify-between gap-3 px-1">
        <div>
          <p className="text-xs font-mono uppercase tracking-wider text-text-muted">{label}</p>
          {file && <p className="mt-1 max-w-[180px] truncate text-xs text-text-muted">{file.name}</p>}
        </div>
        {error && <p className="text-right text-xs text-error">{error}</p>}
      </div>
    </div>
  );
}
