'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import AppShell from '@/components/AppShell';
import UploadCard from '@/components/UploadCard';
import Alert from '@/components/ui/Alert';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Spinner from '@/components/ui/Spinner';
import { useCharacterState } from '@/hooks/useCharacterState';
import { characterAPI } from '@/lib/api';
import { useToast } from '@/components/Toast';
import { IconArrowRight, IconCheck, IconLayers } from '@/components/icons/Icons';

const VIEW_SLOTS = [
  { label: 'Front View', fieldName: 'frontView', direction: 'Facing camera' },
  { label: 'Left View', fieldName: 'leftView', direction: 'Left profile' },
  { label: 'Right View', fieldName: 'rightView', direction: 'Right profile' },
  { label: 'Back View', fieldName: 'backView', direction: 'Facing away' },
];

const CHECKS = ['Drag and drop enabled', 'Preview before upload', 'Replace or remove any image', 'All four views required'];

export default function UploadPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { hasCharacter, loading: characterLoading } = useCharacterState();
  const [files, setFiles] = useState<Record<string, File>>({});
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');

  const uploadedCount = useMemo(() => VIEW_SLOTS.filter((slot) => files[slot.fieldName]).length, [files]);
  const isComplete = uploadedCount === VIEW_SLOTS.length;

  useEffect(() => {
    if (!uploading) return;
    const interval = setInterval(() => setProgress((value) => (value < 90 ? value + 8 : value)), 250);
    return () => clearInterval(interval);
  }, [uploading]);

  const handleContinue = async () => {
    if (!isComplete) {
      setError('Upload all four reference views before continuing.');
      return;
    }

    setUploading(true);
    setProgress(0);
    setError('');

    try {
      const formData = new FormData();
      VIEW_SLOTS.forEach((slot) => formData.append(slot.fieldName, files[slot.fieldName]));
      await characterAPI.upload(formData);
      setProgress(100);
      toast('Reference images uploaded', 'success');
      setTimeout(() => router.push('/generate'), 800);
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string } } };
      setError(e.response?.data?.message || 'Upload failed. Please try again.');
      toast('Upload failed', 'error');
    } finally {
      setUploading(false);
    }
  };

  if (characterLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <AppShell hasCharacter={hasCharacter || isComplete}>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12">
        <div className="mb-8 grid gap-6 lg:grid-cols-[1fr_360px] lg:items-end">
          <div>
            <Badge variant="accent" className="mb-4">Step 03</Badge>
            <h1 className="font-display text-4xl font-bold text-text md:text-5xl">Upload reference images</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-text-secondary">
              Add exactly four angles so ModelForge can create a consistent identity foundation. Prompt generation starts on the next page.
            </p>
          </div>
          <Card variant="glass" padding="md">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-mono uppercase tracking-widest text-text-muted">Upload completion</span>
              <span className="text-xs font-mono text-accent">{uploadedCount}/4</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-surface-2">
              <div className="h-full rounded-full bg-gradient-to-r from-accent to-accent-3 transition-all duration-500" style={{ width: `${(uploadedCount / 4) * 100}%` }} />
            </div>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {VIEW_SLOTS.map((slot) => (
            <UploadCard
              key={slot.fieldName}
              {...slot}
              file={files[slot.fieldName]}
              uploading={uploading}
              progress={progress}
              onFileChange={(fieldName, file) => {
                setFiles((current) => ({ ...current, [fieldName]: file }));
                setError('');
              }}
              onRemove={(fieldName) => {
                setFiles((current) => {
                  const next = { ...current };
                  delete next[fieldName];
                  return next;
                });
              }}
            />
          ))}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px] lg:items-start">
          <Card variant="default" padding="lg">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-accent">
                <IconLayers size={18} />
              </div>
              <div>
                <h2 className="font-display text-lg font-semibold text-text">Reference validation</h2>
                <p className="text-sm text-text-muted">The generation studio unlocks after all required views are ready.</p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {CHECKS.map((check) => (
                <div key={check} className="flex items-center gap-3 text-sm text-text-secondary">
                  <IconCheck size={15} className={isComplete ? 'text-success' : 'text-text-muted'} />
                  {check}
                </div>
              ))}
            </div>
          </Card>

          <div className="space-y-4">
            {error && <Alert variant="error">{error}</Alert>}
            <Button onClick={handleContinue} disabled={!isComplete} loading={uploading} fullWidth size="lg">
              {uploading ? 'Uploading references...' : 'Continue to Generation'}
              {!uploading && <IconArrowRight size={18} />}
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
