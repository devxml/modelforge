// frontend/app/model-sheet/page.tsx
'use client';

import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import ViewSlot from '@/components/ViewSlot';
import { characterAPI } from '@/lib/api';
import { useCharacterState } from '@/hooks/useCharacterState';

const VIEW_SLOTS = [
  { label: 'Front View', fieldName: 'frontView', icon: '👤' },
  { label: 'Back View', fieldName: 'backView', icon: '🔄' },
  { label: 'Left Side', fieldName: 'leftView', icon: '◁' },
  { label: 'Right Side', fieldName: 'rightView', icon: '▷' },
];

export default function ModelSheetPage() {
  const router = useRouter();
  const { hasCharacter, character, loading: charLoading } = useCharacterState();

  const [files, setFiles] = useState<Record<string, File>>({});
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleFileSelect = useCallback((fieldName: string, file: File) => {
    setFiles((prev) => ({ ...prev, [fieldName]: file }));
    setError('');
  }, []);

  const allFilled = VIEW_SLOTS.every((slot) =>
    files[slot.fieldName] || (hasCharacter && character)
  );

  const handleSubmit = async () => {
    const missingViews = VIEW_SLOTS.filter((slot) => !files[slot.fieldName]);

    // If updating: allow partial (only changed slots); if new: require all 4
    if (!hasCharacter && missingViews.length > 0) {
      setError(`Please upload all 4 views: ${missingViews.map((s) => s.label).join(', ')}`);
      return;
    }

    if (hasCharacter && Object.keys(files).length === 0) {
      setError('Please upload at least one new image to update your model sheet.');
      return;
    }

    setUploading(true);
    setError('');

    try {
      const formData = new FormData();

      if (hasCharacter) {
        // Updating: use existing URLs for unchanged slots
        VIEW_SLOTS.forEach((slot) => {
          if (files[slot.fieldName]) {
            formData.append(slot.fieldName, files[slot.fieldName]);
          } else if (character) {
            const urlMap: Record<string, string> = {
              frontView: character.frontUrl,
              backView: character.backUrl,
              leftView: character.leftUrl,
              rightView: character.rightUrl,
            };
            // Send existing URL as a blob
            // In production you'd handle this server-side
          }
        });
        // For simplicity: require all 4 on update too
        VIEW_SLOTS.forEach((slot) => {
          if (files[slot.fieldName]) {
            formData.append(slot.fieldName, files[slot.fieldName]);
          }
        });
      } else {
        VIEW_SLOTS.forEach((slot) => {
          formData.append(slot.fieldName, files[slot.fieldName]);
        });
      }

      await characterAPI.upload(formData);
      setSuccess('Model sheet saved! Redirecting to scene generation...');

      setTimeout(() => router.push('/scene-generate'), 1500);
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string } } };
      setError(e.response?.data?.message || 'Upload failed. Please try again.');
    } finally {
      setUploading(false);
    }
  };

  if (charLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spin w-8 h-8 rounded-full" style={{ border: '2px solid transparent', borderTopColor: 'var(--accent)' }} />
      </div>
    );
  }

  return (
    <>
      <Navbar hasCharacter={hasCharacter} />
      <main className="max-w-4xl mx-auto px-6 py-10">

        {/* Header */}
        <div className="mb-8 fade-up fade-up-1">
          <div className="flex items-center gap-3 mb-3">
            <span
              className="font-mono text-xs px-3 py-1 rounded-full"
              style={{ background: 'rgba(232,93,74,0.15)', color: 'var(--accent)', border: '1px solid rgba(232,93,74,0.3)' }}
            >
              Step 01
            </span>
            {hasCharacter && (
              <span
                className="font-mono text-xs px-3 py-1 rounded-full"
                style={{ background: 'rgba(91,196,168,0.15)', color: '#5bc4a8', border: '1px solid rgba(91,196,168,0.3)' }}
              >
                ✓ Model sheet exists — update below
              </span>
            )}
          </div>
          <h1 className="font-display text-4xl text-white mb-2">Model Sheet</h1>
          <p className="font-body text-sm" style={{ color: 'var(--muted)' }}>
            Upload 4 reference views of your model. These images lock your AI identity —
            face, hairstyle, and body proportions will stay identical across every generated scene.
          </p>
        </div>

        {/* Upload grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 fade-up fade-up-2">
          {VIEW_SLOTS.map((slot) => (
            <ViewSlot
              key={slot.fieldName}
              label={slot.label}
              fieldName={slot.fieldName}
              icon={slot.icon}
              onFileSelect={handleFileSelect}
              existingUrl={
                hasCharacter && character
                  ? {
                      frontView: character.frontUrl,
                      backView: character.backUrl,
                      leftView: character.leftUrl,
                      rightView: character.rightUrl,
                    }[slot.fieldName]
                  : undefined
              }
            />
          ))}
        </div>

        {/* Tips */}
        <div
          className="rounded-xl p-4 mb-6 border fade-up fade-up-3"
          style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <p className="text-xs font-mono uppercase tracking-widest mb-3" style={{ color: 'var(--muted)' }}>
            Tips for best results
          </p>
          <ul className="space-y-1">
            {[
              'Use photos with neutral/white background',
              'Full body shots work best for each view',
              'Good lighting — avoid heavy shadows on face',
              'Same outfit in all 4 views for consistency',
            ].map((tip) => (
              <li key={tip} className="flex items-start gap-2 text-sm font-body" style={{ color: 'var(--text)' }}>
                <span style={{ color: 'var(--accent)' }}>→</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>

        {/* Feedback */}
        {error && (
          <div
            className="mb-4 px-4 py-3 rounded-lg text-sm font-body"
            style={{ background: 'rgba(232,93,74,0.1)', border: '1px solid rgba(232,93,74,0.3)', color: 'var(--accent)' }}
          >
            {error}
          </div>
        )}
        {success && (
          <div
            className="mb-4 px-4 py-3 rounded-lg text-sm font-body"
            style={{ background: 'rgba(91,196,168,0.1)', border: '1px solid rgba(91,196,168,0.3)', color: '#5bc4a8' }}
          >
            {success}
          </div>
        )}

        {/* Submit */}
        <button
          onClick={handleSubmit}
          disabled={uploading}
          className="w-full py-4 rounded-xl font-body font-medium text-white transition-all hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed fade-up fade-up-4"
          style={{ background: 'var(--accent)' }}
        >
          {uploading
            ? 'Uploading to Cloudinary...'
            : hasCharacter
            ? 'Update Model Sheet'
            : 'Save Model Sheet & Continue →'}
        </button>
      </main>
    </>
  );
}
