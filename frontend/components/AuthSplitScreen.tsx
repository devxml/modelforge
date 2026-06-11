'use client';

import Link from 'next/link';
import Card from '@/components/ui/Card';
import { IconArrowRight, IconCheck, IconLayers, IconLock, IconSparkles } from '@/components/icons/Icons';

interface AuthSplitScreenProps {
  mode: 'login' | 'register';
  error?: string;
  children: React.ReactNode;
}

const PROOF_POINTS = [
  'Four-view identity capture',
  'Prompt-to-image studio',
  'Consistent gallery outputs',
];

export default function AuthSplitScreen({ mode, error, children }: AuthSplitScreenProps) {
  const isLogin = mode === 'login';

  return (
    <main className="min-h-screen grid lg:grid-cols-[1.05fr_0.95fr] bg-bg overflow-hidden">
      <section className="relative hidden lg:flex min-h-screen flex-col justify-between border-r border-border p-10 xl:p-14">
        <div className="absolute inset-0 mesh-bg" />
        <div className="absolute inset-0 grid-pattern opacity-30" />
        <div className="relative z-10 flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center shadow-lg shadow-accent/25">
            <IconSparkles size={20} className="text-white" />
          </div>
          <span className="font-display font-semibold text-2xl text-text">
            Model<span className="gradient-text">Forge</span>
          </span>
        </div>

        <div className="relative z-10 max-w-2xl">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-mono uppercase tracking-widest text-text-muted">
            <IconLock size={13} className="text-accent" />
            AI identity generation platform
          </div>
          <h1 className="font-display text-6xl xl:text-7xl font-bold leading-[0.92] text-text">
            Create a model once. Generate every campaign.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-text-secondary">
            Upload four reference images, build a durable AI identity, then generate new scenes without losing the person.
          </p>
        </div>

        <div className="relative z-10 grid grid-cols-3 gap-3">
          {PROOF_POINTS.map((point, index) => (
            <div key={point} className="rounded-2xl border border-white/10 bg-white/[0.045] p-4 backdrop-blur-xl">
              <div className="mb-8 flex h-9 w-9 items-center justify-center rounded-xl bg-accent/15 text-accent">
                {index === 0 ? <IconLayers size={17} /> : index === 1 ? <IconSparkles size={17} /> : <IconCheck size={17} />}
              </div>
              <p className="text-sm font-medium text-text">{point}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative flex min-h-screen items-center justify-center px-5 py-10">
        <div className="absolute inset-0 mesh-bg lg:hidden" />
        <div className="relative z-10 w-full max-w-md animate-fade-up">
          <Link href="/" className="mb-8 flex items-center justify-center gap-2.5 lg:hidden">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center">
              <IconSparkles size={18} className="text-white" />
            </div>
            <span className="font-display font-semibold text-xl text-text">
              Model<span className="gradient-text">Forge</span>
            </span>
          </Link>

          <div className="mb-7 text-center lg:text-left">
            <p className="mb-3 text-xs font-mono uppercase tracking-widest text-accent">
              {isLogin ? 'Welcome back' : 'Start your studio'}
            </p>
            <h2 className="font-display text-3xl font-semibold text-text">
              {isLogin ? 'Sign in to ModelForge' : 'Create your ModelForge account'}
            </h2>
            <p className="mt-3 text-sm leading-6 text-text-muted">
              {isLogin ? 'Continue to onboarding, uploads, and your generation studio.' : 'Social login ready, dark-mode native, and built for AI image workflows.'}
            </p>
          </div>

          <Card variant="glass" padding="lg">
            <button className="mb-4 flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-white/[0.03] px-4 py-3 text-sm font-medium text-text-secondary transition hover:border-border-hover hover:bg-white/[0.06]">
              <span className="h-4 w-4 rounded-full bg-gradient-to-br from-white to-text-muted" />
              Continue with Google
            </button>
            <div className="mb-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-border" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-text-muted">Email</span>
              <div className="h-px flex-1 bg-border" />
            </div>
            {error && (
              <div className="mb-5 rounded-xl border border-error/20 bg-error/10 px-4 py-3 text-sm text-error">
                {error}
              </div>
            )}
            {children}
          </Card>

          <p className="mt-6 text-center text-sm text-text-muted">
            {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
            <Link href={isLogin ? '/register' : '/login'} className="inline-flex items-center gap-1 font-medium text-accent transition hover:text-accent-hover">
              {isLogin ? 'Create one' : 'Sign in'}
              <IconArrowRight size={13} />
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
