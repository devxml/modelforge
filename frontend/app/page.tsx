// frontend/app/page.tsx
'use client';

import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Gradient orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10"
        style={{ background: 'var(--accent)' }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full blur-3xl opacity-10"
        style={{ background: 'var(--accent2)' }}
      />

      <div className="relative z-10 text-center px-6 max-w-3xl">
        <div className="fade-up fade-up-1">
          <span
            className="inline-block text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full border mb-8"
            style={{ borderColor: 'var(--border2)', color: 'var(--accent)', background: 'rgba(232,93,74,0.1)' }}
          >
            AI Model Identity Platform
          </span>
        </div>

        <h1
          className="fade-up fade-up-2 font-display text-6xl md:text-8xl leading-none mb-6"
          style={{ color: 'white' }}
        >
          Model
          <span style={{ color: 'var(--accent)' }}>Forge</span>
        </h1>

        <p
          className="fade-up fade-up-3 text-lg md:text-xl leading-relaxed mb-10 font-body"
          style={{ color: 'var(--muted)' }}
        >
          Upload your model&apos;s 4 reference views once.
          <br />
          Generate consistent scenes across every niche, forever.
        </p>

        <div className="fade-up fade-up-4 flex gap-4 justify-center flex-wrap">
          <Link
            href="/register"
            className="px-8 py-3.5 rounded-lg font-body font-medium text-white transition-all hover:opacity-90 hover:scale-105"
            style={{ background: 'var(--accent)' }}
          >
            Get Started
          </Link>
          <Link
            href="/login"
            className="px-8 py-3.5 rounded-lg font-body font-medium transition-all hover:opacity-80"
            style={{ border: '1px solid var(--border2)', color: 'var(--text)' }}
          >
            Sign In
          </Link>
        </div>

        {/* Steps */}
        <div className="fade-up fade-up-4 mt-20 grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
          {[
            {
              step: '01',
              title: 'Model Sheet',
              desc: 'Upload front, back, left and right reference views. Your model identity is locked.',
              color: 'var(--accent)',
            },
            {
              step: '02',
              title: 'Scene Generation',
              desc: 'Pick a niche, describe the scene. Gemini + SDXL generate consistent images every time.',
              color: 'var(--accent2)',
            },
          ].map(({ step, title, desc, color }) => (
            <div
              key={step}
              className="p-5 rounded-xl border"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <div className="font-mono text-xs mb-3" style={{ color }}>
                Step {step}
              </div>
              <div className="font-body font-semibold text-white mb-2">{title}</div>
              <div className="font-body text-sm" style={{ color: 'var(--muted)' }}>
                {desc}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
