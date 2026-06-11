'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import AppShell from '@/components/AppShell';
import LoadingOverlay from '@/components/LoadingOverlay';
import NicheSelector from '@/components/NicheSelector';
import Alert from '@/components/ui/Alert';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Spinner from '@/components/ui/Spinner';
import { useCharacterState } from '@/hooks/useCharacterState';
import { generateAPI } from '@/lib/api';
import { useToast } from '@/components/Toast';
import { IconArrowRight, IconLock, IconSparkles, IconZap } from '@/components/icons/Icons';
import type { GeneratePayload, Generation } from '@/types';

interface PromptField {
  key: keyof Omit<GeneratePayload, 'niche'>;
  label: string;
  placeholder: string;
}

const FALLBACK_FIELDS: PromptField[] = [
  { key: 'outfit', label: 'Outfit', placeholder: 'Black silk slip dress with gold accessories' },
  { key: 'location', label: 'Location', placeholder: 'Rooftop in Tokyo at sunset' },
  { key: 'mood', label: 'Mood', placeholder: 'Confident, cinematic, calm' },
  { key: 'lighting', label: 'Lighting', placeholder: 'Golden hour, softbox, neon rim light' },
  { key: 'cameraAngle', label: 'Camera Angle', placeholder: 'Full body portrait, low angle, 85mm lens' },
];

const EMPTY_FORM: GeneratePayload = {
  niche: 'fashion',
  outfit: '',
  location: '',
  mood: '',
  lighting: '',
  cameraAngle: '',
};

export default function GeneratePage() {
  const router = useRouter();
  const { toast } = useToast();
  const { hasCharacter, character, loading: characterLoading } = useCharacterState();
  const [form, setForm] = useState<GeneratePayload>(EMPTY_FORM);
  const [fields, setFields] = useState<PromptField[]>(FALLBACK_FIELDS);
  const [history, setHistory] = useState<Generation[]>([]);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!characterLoading && !hasCharacter) router.push('/upload');
  }, [characterLoading, hasCharacter, router]);

  useEffect(() => {
    if (!hasCharacter) return;
    const loadStudio = async () => {
      try {
        const [configResponse, historyResponse] = await Promise.all([
          generateAPI.getConfig(),
          generateAPI.getHistory(),
        ]);
        setFields(configResponse.data.fields || FALLBACK_FIELDS);
        setHistory(historyResponse.data.generations || []);
      } catch {
        setFields(FALLBACK_FIELDS);
      }
    };
    loadStudio();
  }, [hasCharacter]);

  const generate = async () => {
    setGenerating(true);
    setError('');
    try {
      const response = await generateAPI.generate(form);
      const generation = response.data.generation as Generation;
      sessionStorage.setItem('modelforge.latestGeneration', JSON.stringify(generation));
      toast('Images generated successfully', 'success');
      router.push('/results');
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string; redirect?: string } } };
      const message = e.response?.data?.message || 'Generation failed. Please try again.';
      setError(message);
      toast(message, 'error');
      if (e.response?.data?.redirect) router.push(e.response.data.redirect);
    } finally {
      setGenerating(false);
    }
  };

  if (characterLoading || !character) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  const refs = [
    { label: 'Front', url: character.frontUrl },
    { label: 'Left', url: character.leftUrl },
    { label: 'Right', url: character.rightUrl },
    { label: 'Back', url: character.backUrl },
  ];

  return (
    <AppShell hasCharacter={hasCharacter}>
      {generating && <LoadingOverlay />}
      <div className="mx-auto grid min-h-[calc(100vh-72px)] max-w-[1600px] gap-6 px-4 py-6 sm:px-6 xl:grid-cols-[260px_minmax(0,1fr)_320px]">
        <aside className="space-y-4">
          <div>
            <Badge variant="success" className="mb-3">Identity Locked</Badge>
            <h1 className="font-display text-2xl font-semibold text-text">Reference Set</h1>
            <p className="mt-2 text-sm leading-6 text-text-muted">View only. Return to Upload to replace references.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-1">
            {refs.map((ref) => (
              <Card key={ref.label} variant="glass" padding="sm">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-border">
                  <Image src={ref.url} alt={`${ref.label} reference`} fill className="object-cover" sizes="240px" />
                </div>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xs font-mono text-text-muted">{ref.label}</span>
                  <IconLock size={13} className="text-accent" />
                </div>
              </Card>
            ))}
          </div>
        </aside>

        <main>
          <div className="mb-6">
            <Badge variant="accent" className="mb-4">Step 04</Badge>
            <h2 className="font-display text-4xl font-bold text-text md:text-5xl">Generation studio</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-text-secondary">
              Prompt fields are loaded from the backend configuration, then sent to the existing AI generation pipeline.
            </p>
          </div>

          <Card variant="elevated" padding="lg">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                <IconSparkles size={20} />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-text">Prompt controls</h3>
                <p className="text-sm text-text-muted">Describe the image while the identity remains fixed.</p>
              </div>
            </div>

            <div className="mb-6">
              <NicheSelector selected={form.niche} onSelect={(niche) => setForm((current) => ({ ...current, niche }))} />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {fields.map((field) => (
                <Input
                  key={field.key}
                  label={field.label}
                  value={form[field.key]}
                  placeholder={field.placeholder}
                  onChange={(event) => setForm((current) => ({ ...current, [field.key]: event.target.value }))}
                />
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-border bg-white/[0.025] p-4">
              <p className="text-xs font-mono uppercase tracking-widest text-text-muted">Settings</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {['4 outputs', 'Identity lock on', '30-60 sec estimate'].map((setting) => (
                  <div key={setting} className="rounded-xl border border-border bg-surface/60 px-3 py-2 text-sm text-text-secondary">{setting}</div>
                ))}
              </div>
            </div>

            {error && <div className="mt-5"><Alert variant="error">{error}</Alert></div>}
            <Button onClick={generate} loading={generating} fullWidth size="lg" className="mt-6">
              <IconZap size={18} />
              {generating ? 'Generating images...' : 'Generate Images'}
            </Button>
          </Card>
        </main>

        <aside>
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-display text-xl font-semibold text-text">History</h3>
            <Button variant="ghost" size="sm" onClick={() => router.push('/results')}>
              Open
              <IconArrowRight size={14} />
            </Button>
          </div>
          <div className="space-y-3">
            {history.length === 0 && (
              <Card variant="glass">
                <p className="text-sm text-text-secondary">Previous generations will appear here after your first run.</p>
              </Card>
            )}
            {history.slice(0, 8).map((item) => (
              <button
                key={item.id || item._id}
                className="block w-full rounded-2xl border border-border bg-white/[0.025] p-3 text-left transition hover:border-border-hover hover:bg-white/[0.045]"
                onClick={() => {
                  sessionStorage.setItem('modelforge.latestGeneration', JSON.stringify(item));
                  router.push('/results');
                }}
              >
                <div className="grid grid-cols-4 gap-1.5">
                  {item.outputUrls.slice(0, 4).map((url, index) => (
                    <div key={url + index} className="relative aspect-[3/4] overflow-hidden rounded-lg bg-surface-2">
                      <Image src={url} alt="" fill className="object-cover" sizes="70px" />
                    </div>
                  ))}
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-xs capitalize text-text-secondary">{item.niche}</span>
                  <span className="text-[10px] font-mono text-text-muted">{new Date(item.createdAt).toLocaleDateString()}</span>
                </div>
              </button>
            ))}
          </div>
        </aside>
      </div>
    </AppShell>
  );
}
