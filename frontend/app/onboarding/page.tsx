'use client';

import Link from 'next/link';
import type { CSSProperties } from 'react';
import AppShell from '@/components/AppShell';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import { useCharacterState } from '@/hooks/useCharacterState';
import { IconArrowRight, IconCamera, IconCheck, IconImage, IconLayers, IconSparkles } from '@/components/icons/Icons';

const HOW_IT_WORKS = [
  { title: 'Upload 4 reference images', copy: 'Front, left, right, and back views establish the visual identity.', icon: IconLayers },
  { title: 'AI builds consistent identity', copy: 'ModelForge locks facial structure, hair, and proportions.', icon: IconSparkles },
  { title: 'Enter generation prompts', copy: 'Describe wardrobe, mood, location, lighting, and camera language.', icon: IconCamera },
  { title: 'Receive generated images', copy: 'Browse, compare, favorite, download, and regenerate from the gallery.', icon: IconImage },
];

const PRACTICES = ['Face clearly visible', 'Good lighting', 'Neutral expressions', 'Different angles'];

export default function OnboardingPage() {
  const { hasCharacter } = useCharacterState();

  return (
    <AppShell hasCharacter={hasCharacter}>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-12">
        <section className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.035] p-8 md:p-12">
          <div className="absolute inset-0 mesh-bg opacity-80" />
          <div className="relative z-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <Badge variant="accent" className="mb-6">Welcome to ModelForge</Badge>
              <h1 className="font-display text-4xl font-bold leading-tight text-text md:text-6xl">
                Build one consistent AI identity, then generate the whole visual world around it.
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-7 text-text-secondary md:text-lg">
                ModelForge starts with four reference images, creates an identity foundation, and turns your prompts into new images of the same person.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              {['Front', 'Left', 'Right', 'Back'].map((view, index) => (
                <div key={view} className="aspect-[4/5] rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-3">
                  <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-bg/45 p-3">
                    <span className="text-xs font-mono text-text-muted">{view}</span>
                    <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${index % 2 ? 'from-accent-2 to-accent-3' : 'from-accent to-accent-2'} opacity-80`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-4">
          {HOW_IT_WORKS.map((step, index) => {
            const Icon = step.icon;
            return (
              <Card key={step.title} variant="glass" className="animate-fade-up" style={{ animationDelay: `${index * 80}ms` } as CSSProperties}>
                <div className="mb-6 flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/15 text-accent">
                    <Icon size={20} />
                  </div>
                  <span className="font-mono text-xs text-text-muted">0{index + 1}</span>
                </div>
                <h2 className="font-display text-lg font-semibold text-text">{step.title}</h2>
                <p className="mt-3 text-sm leading-6 text-text-muted">{step.copy}</p>
              </Card>
            );
          })}
        </section>

        <section className="mt-8 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <Card variant="default" padding="lg">
            <p className="mb-5 text-xs font-mono uppercase tracking-widest text-text-muted">Best Practices</p>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {PRACTICES.map((practice) => (
                <div key={practice} className="flex items-center gap-3 rounded-xl border border-border bg-white/[0.025] px-4 py-3 text-sm text-text-secondary">
                  <IconCheck size={15} className="text-success" />
                  {practice}
                </div>
              ))}
            </div>
          </Card>

          <Card variant="elevated" padding="lg">
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-mono uppercase tracking-widest text-text-muted">Example Results</p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-text">Same identity, different creative direction.</h2>
              </div>
              <Badge variant="success">Identity locked</Badge>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {['Editorial', 'Studio', 'Streetwear'].map((label, index) => (
                <div key={label} className="aspect-[3/4] overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-accent/25 via-surface-2 to-accent-3/15 p-3">
                  <div className="flex h-full flex-col justify-end rounded-xl bg-black/20 p-3">
                    <span className="text-xs font-mono text-white/80">{label}</span>
                    <span className="mt-1 text-[10px] text-white/45">Variation 0{index + 1}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </section>

        <div className="mt-8 flex justify-end">
          <Link href="/upload">
            <Button size="lg">
              Start Creating
              <IconArrowRight size={18} />
            </Button>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
