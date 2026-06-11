'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import AppShell from '@/components/AppShell';
import ResultGallery from '@/components/ResultGallery';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Spinner from '@/components/ui/Spinner';
import { useCharacterState } from '@/hooks/useCharacterState';
import { generateAPI } from '@/lib/api';
import { IconArrowRight, IconImage, IconSparkles } from '@/components/icons/Icons';
import type { Generation } from '@/types';

export default function ResultsPage() {
  const router = useRouter();
  const { hasCharacter, loading: characterLoading } = useCharacterState();
  const [generation, setGeneration] = useState<Generation | null>(null);
  const [history, setHistory] = useState<Generation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!characterLoading && !hasCharacter) router.push('/upload');
  }, [characterLoading, hasCharacter, router]);

  useEffect(() => {
    if (!hasCharacter) return;
    const loadResults = async () => {
      setLoading(true);
      const stored = sessionStorage.getItem('modelforge.latestGeneration');
      if (stored) {
        try {
          setGeneration(JSON.parse(stored));
        } catch {
          sessionStorage.removeItem('modelforge.latestGeneration');
        }
      }

      try {
        const response = await generateAPI.getHistory();
        const generations = response.data.generations || [];
        setHistory(generations);
        if (!stored && generations[0]) setGeneration(generations[0]);
      } finally {
        setLoading(false);
      }
    };
    loadResults();
  }, [hasCharacter]);

  if (characterLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <AppShell hasCharacter={hasCharacter}>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12">
        <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <Badge variant="accent" className="mb-4">Step 05</Badge>
            <h1 className="font-display text-4xl font-bold text-text md:text-5xl">Results gallery</h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-text-secondary">
              Review generated images, open fullscreen previews, favorite strong outputs, compare variations, download, or regenerate from the studio.
            </p>
          </div>
          <Button variant="secondary" size="lg" onClick={() => router.push('/generate')}>
            <IconSparkles size={18} />
            New Generation
          </Button>
        </div>

        {!generation && (
          <Card variant="glass" padding="lg" className="py-16 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/15 text-accent">
              <IconImage size={28} />
            </div>
            <h2 className="font-display text-2xl font-semibold text-text">No generated images yet</h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-text-muted">
              Complete a generation run and your premium gallery will appear here.
            </p>
            <Button className="mt-6" onClick={() => router.push('/generate')}>
              Go to Generation
              <IconArrowRight size={18} />
            </Button>
          </Card>
        )}

        {generation && (
          <ResultGallery
            images={generation.outputUrls}
            niche={generation.niche}
            onRegenerate={() => router.push('/generate')}
          />
        )}

        {history.length > 1 && (
          <section className="mt-12 border-t border-border pt-8">
            <h2 className="mb-4 font-display text-2xl font-semibold text-text">Previous sets</h2>
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {history.slice(0, 6).map((item) => (
                <button
                  key={item.id || item._id}
                  className="rounded-2xl border border-border bg-white/[0.025] p-3 text-left transition hover:border-border-hover hover:bg-white/[0.045]"
                  onClick={() => {
                    setGeneration(item);
                    sessionStorage.setItem('modelforge.latestGeneration', JSON.stringify(item));
                  }}
                >
                  <div className="grid grid-cols-4 gap-2">
                    {item.outputUrls.slice(0, 4).map((url, index) => (
                      <div key={url + index} className="relative aspect-[3/4] overflow-hidden rounded-lg bg-surface-2">
                        <Image src={url} alt="" fill className="object-cover" sizes="120px" />
                      </div>
                    ))}
                  </div>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-sm capitalize text-text-secondary">{item.niche}</span>
                    <span className="text-xs font-mono text-text-muted">{new Date(item.createdAt).toLocaleDateString()}</span>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </AppShell>
  );
}
