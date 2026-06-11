'use client';

import Link from 'next/link';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import {
  IconSparkles,
  IconLayers,
  IconZap,
  IconLock,
  IconArrowRight,
  IconCamera,
} from '@/components/icons/Icons';

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Upload Model Sheet',
    description: 'Four reference views lock your model\'s face, hair, and proportions.',
    icon: IconLayers,
    color: 'from-accent to-accent-2',
  },
  {
    step: '02',
    title: 'Describe Your Scene',
    description: 'Pick a niche and describe outfit, location, mood, and lighting.',
    icon: IconCamera,
    color: 'from-accent-2 to-violet-500',
  },
  {
    step: '03',
    title: 'Generate & Export',
    description: 'AI creates 4 consistent variations. Download or compare instantly.',
    icon: IconSparkles,
    color: 'from-violet-500 to-accent-3',
  },
];

const FEATURES = [
  { icon: IconLock, title: 'Identity Lock', desc: 'Same face across every generation' },
  { icon: IconZap, title: 'Fast Pipeline', desc: 'Results in under 60 seconds' },
  { icon: IconSparkles, title: '5 Creative Niches', desc: 'Fashion, fitness, beauty & more' },
];

export default function HomePage() {
  return (
    <main className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 mesh-bg" />
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[300px] bg-accent-2/8 rounded-full blur-[100px] pointer-events-none" />

      {/* Nav */}
      <header className="relative z-10 flex items-center justify-between px-6 py-5 max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center shadow-lg shadow-accent/25">
            <IconSparkles size={18} className="text-white" />
          </div>
          <span className="font-display font-semibold text-xl text-text">
            Model<span className="gradient-text">Forge</span>
          </span>
        </Link>
        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" size="sm">Sign In</Button>
          </Link>
          <Link href="/register">
            <Button size="sm">Get Started</Button>
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="relative z-10 px-6 pt-16 pb-24 max-w-7xl mx-auto">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-up delay-100">
            <Badge variant="accent" className="mb-8">
              AI Model Identity Platform
            </Badge>
          </div>

          <h1 className="animate-fade-up delay-200 font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight text-text mb-6">
            One model.
            <br />
            <span className="gradient-text">Infinite scenes.</span>
          </h1>

          <p className="animate-fade-up delay-300 text-lg md:text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed mb-10">
            Upload four reference views once. Generate consistent AI imagery across
            poses, outfits, and environments — with identity locked on every output.
          </p>

          <div className="animate-fade-up delay-400 flex flex-col sm:flex-row gap-4 justify-center mb-20">
            <Link href="/register">
              <Button size="lg" className="min-w-[200px]">
                Start Creating
                <IconArrowRight size={18} />
              </Button>
            </Link>
            <Link href="/login">
              <Button variant="secondary" size="lg" className="min-w-[200px]">
                Sign In
              </Button>
            </Link>
          </div>

          {/* Feature pills */}
          <div className="animate-fade-up delay-500 flex flex-wrap justify-center gap-4 mb-24">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex items-center gap-3 px-4 py-3 rounded-2xl glass"
              >
                <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
                  <Icon size={18} />
                </div>
                <div className="text-left">
                  <p className="text-sm font-medium text-text">{title}</p>
                  <p className="text-xs text-text-muted">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Workflow illustration */}
        <div className="animate-fade-up delay-500 max-w-5xl mx-auto">
          <p className="text-center text-xs font-mono uppercase tracking-widest text-text-muted mb-8">
            How it works
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            {WORKFLOW_STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <Card key={step.step} variant="glass" className="relative group hover:border-border-hover transition-all duration-300">
                  {index < WORKFLOW_STEPS.length - 1 && (
                    <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10 text-text-muted">
                      <IconArrowRight size={16} />
                    </div>
                  )}
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-5 shadow-lg group-hover:scale-105 transition-transform`}>
                    <Icon size={22} className="text-white" />
                  </div>
                  <span className="text-xs font-mono text-accent mb-2 block">Step {step.step}</span>
                  <h3 className="font-display text-lg font-semibold text-text mb-2">{step.title}</h3>
                  <p className="text-sm text-text-muted leading-relaxed">{step.description}</p>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Visual workflow demo */}
        <div className="animate-fade-up delay-500 mt-20 max-w-4xl mx-auto">
          <Card variant="elevated" padding="lg" className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent-2/5 pointer-events-none" />
            <div className="relative grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="font-display text-2xl font-semibold text-text mb-3">
                  From reference to runway
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-6">
                  Your four reference images become the foundation for every generation.
                  Gemini crafts the perfect prompt while SDXL preserves your model&apos;s unique identity.
                </p>
                <div className="space-y-3">
                  {['Front · Back · Left · Right views', 'Gemini prompt engineering', 'SDXL × 4 parallel generations'].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-sm text-text-secondary">
                      <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {['Front', 'Back', 'Left', 'Right'].map((view, i) => (
                  <div
                    key={view}
                    className="aspect-[2/3] rounded-xl bg-surface-2 border border-border flex flex-col items-center justify-center gap-2"
                  >
                    <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${WORKFLOW_STEPS[i % 3].color} opacity-60`} />
                    <span className="text-[10px] font-mono text-text-muted">{view}</span>
                  </div>
                ))}
                <div className="col-span-4 flex items-center justify-center py-2">
                  <IconArrowRight size={16} className="text-text-muted rotate-90 md:rotate-0" />
                </div>
                <div className="col-span-4 grid grid-cols-4 gap-2">
                  {[1, 2, 3, 4].map((n) => (
                    <div
                      key={n}
                      className="aspect-[2/3] rounded-xl bg-gradient-to-br from-accent/20 to-accent-2/20 border border-accent/20 flex items-center justify-center"
                    >
                      <span className="text-xs font-mono text-accent">#{n}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 px-6 py-20 border-t border-border">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-text mb-4">
            Ready to forge your model?
          </h2>
          <p className="text-text-secondary mb-8">
            Join ModelForge and create consistent AI imagery in minutes.
          </p>
          <Link href="/register">
            <Button size="lg">
              Create Free Account
              <IconArrowRight size={18} />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-8 border-t border-border">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-text-muted">
          <span className="font-display font-medium text-text">
            Model<span className="gradient-text">Forge</span>
          </span>
          <p>© {new Date().getFullYear()} ModelForge. AI model identity platform.</p>
        </div>
      </footer>
    </main>
  );
}
