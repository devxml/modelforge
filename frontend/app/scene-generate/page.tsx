// frontend/app/scene-generate/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import NicheSelector from '@/components/NicheSelector';
import LoadingOverlay from '@/components/LoadingOverlay';
import ResultGallery from '@/components/ResultGallery';
import { useCharacterState } from '@/hooks/useCharacterState';
import { generateAPI } from '@/lib/api';
import type { Generation } from '@/types';

interface FormState {
  niche: string;
  outfit: string;
  location: string;
  mood: string;
  lighting: string;
  cameraAngle: string;
}

const FIELD_CONFIGS = [
  { key: 'outfit', label: 'Outfit', placeholder: 'e.g. black silk slip dress with gold accessories', icon: '👗' },
  { key: 'location', label: 'Location', placeholder: 'e.g. rooftop in Tokyo at sunset', icon: '📍' },
  { key: 'mood', label: 'Mood', placeholder: 'e.g. confident, mysterious, playful', icon: '✨' },
  { key: 'lighting', label: 'Lighting', placeholder: 'e.g. golden hour, studio softbox, neon rim light', icon: '💡' },
  { key: 'cameraAngle', label: 'Camera Angle', placeholder: 'e.g. full body shot, close-up portrait, low angle', icon: '📷' },
] as const;

export default function SceneGeneratePage() {
  const router = useRouter();
  const { hasCharacter, character, loading: charLoading } = useCharacterState();

  const [form, setForm] = useState<FormState>({
    niche: 'fashion',
    outfit: '',
    location: '',
    mood: '',
    lighting: '',
    cameraAngle: '',
  });

  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<Generation | null>(null);

  // Guard: redirect to Step 1 if no character
  useEffect(() => {
    if (!charLoading && !hasCharacter) {
      router.push('/model-sheet');
    }
  }, [hasCharacter, charLoading, router]);

  const handleChange = (key: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError('');
  };

  const handleGenerate = async () => {
    if (!form.niche) {
      setError('Please select a niche');
      return;
    }

    setGenerating(true);
    setError('');
    setResult(null);

    try {
      const response = await generateAPI.generate(form);
      setResult(response.data.generation);
    } catch (err: unknown) {
      const e = err as { response?: { data?: { message?: string; redirect?: string } } };
      const message = e.response?.data?.message || 'Generation failed. Please try again.';
      const redirect = e.response?.data?.redirect;
      setError(message);
      if (redirect) setTimeout(() => router.push(redirect), 2000);
    } finally {
      setGenerating(false);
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
      {generating && <LoadingOverlay />}
      <Navbar hasCharacter={hasCharacter} />

      <main className="max-w-5xl mx-auto px-6 py-10">

        {/* Header */}
        <div className="flex items-start justify-between mb-8 fade-up fade-up-1">
          <div>
            <span
              className="inline-block font-mono text-xs px-3 py-1 rounded-full mb-3"
              style={{ background: 'rgba(240,160,75,0.15)', color: 'var(--accent2)', border: '1px solid rgba(240,160,75,0.3)' }}
            >
              Step 02
            </span>
            <h1 className="font-display text-4xl text-white mb-2">Scene Generation</h1>
            <p className="font-body text-sm" style={{ color: 'var(--muted)' }}>
              Describe your scene. Gemini will engineer the perfect SDXL prompt.
              Your model&apos;s identity is locked across every generation.
            </p>
          </div>

          {/* Locked identity preview strip */}
          {character && (
            <div
              className="hidden md:flex gap-1 p-2 rounded-xl border flex-shrink-0 ml-6"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              {[character.frontUrl, character.backUrl, character.leftUrl, character.rightUrl].map((url, i) => (
                <div
                  key={i}
                  className="relative rounded-lg overflow-hidden"
                  style={{ width: 48, height: 64 }}
                >
                  <Image src={url} alt={`ref ${i}`} fill className="object-cover" sizes="48px" />
                </div>
              ))}
              <div className="flex flex-col justify-end pl-1">
                <span className="text-xs font-mono" style={{ color: 'var(--accent)' }}>🔒</span>
                <span className="text-xs font-mono" style={{ color: 'var(--muted)', fontSize: '9px' }}>locked</span>
              </div>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* LEFT: Prompt Sheet */}
          <div
            className="lg:col-span-3 rounded-2xl p-6 border fade-up fade-up-2"
            style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
          >
            <h2 className="font-display text-xl text-white mb-5">Prompt Sheet</h2>

            {/* Niche */}
            <div className="mb-6">
              <NicheSelector
                selected={form.niche}
                onSelect={(niche) => handleChange('niche', niche)}
              />
            </div>

            {/* Characteristics */}
            <div className="space-y-4">
              {FIELD_CONFIGS.map(({ key, label, placeholder, icon }) => (
                <div key={key}>
                  <label
                    className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest mb-2"
                    style={{ color: 'var(--muted)' }}
                  >
                    <span>{icon}</span>
                    {label}
                  </label>
                  <input
                    type="text"
                    value={form[key]}
                    onChange={(e) => handleChange(key, e.target.value)}
                    placeholder={placeholder}
                    className="w-full px-4 py-3 rounded-lg text-sm font-body outline-none transition-all"
                    style={{ background: '#161a24', border: '1px solid var(--border)', color: 'white' }}
                    onFocus={(e) => (e.target.style.borderColor = 'var(--accent2)')}
                    onBlur={(e) => (e.target.style.borderColor = 'var(--border)')}
                  />
                </div>
              ))}
            </div>

            {/* Error */}
            {error && (
              <div
                className="mt-4 px-4 py-3 rounded-lg text-sm font-body"
                style={{ background: 'rgba(232,93,74,0.1)', border: '1px solid rgba(232,93,74,0.3)', color: 'var(--accent)' }}
              >
                {error}
              </div>
            )}

            {/* Generate button */}
            <button
              onClick={handleGenerate}
              disabled={generating}
              className="w-full mt-6 py-4 rounded-xl font-body font-medium text-white transition-all hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))' }}
            >
              {generating ? 'Generating 4 scenes...' : '⚡ Generate Scenes'}
            </button>

            <p className="text-xs text-center font-mono mt-3" style={{ color: 'var(--muted)' }}>
              4 unique variations · identity locked · ~30-60 seconds
            </p>
          </div>

          {/* RIGHT: Info panel */}
          <div className="lg:col-span-2 space-y-4 fade-up fade-up-3">

            {/* How it works */}
            <div
              className="rounded-2xl p-5 border"
              style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
            >
              <h3 className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--muted)' }}>
                Pipeline
              </h3>
              {[
                { label: 'Your inputs', icon: '📝', desc: 'Niche + characteristics sent to backend' },
                { label: 'Gemini Flash', icon: '🤖', desc: 'Converts natural language → optimised SDXL prompt' },
                { label: 'SDXL × 4', icon: '🎨', desc: '4 parallel generations with your reference views injected' },
                { label: 'Identity lock', icon: '🔒', desc: 'Face, hair, body proportions preserved across all scenes' },
              ].map(({ label, icon, desc }, i) => (
                <div key={label} className="flex gap-3 mb-3 last:mb-0">
                  <div className="flex flex-col items-center">
                    <div className="text-lg">{icon}</div>
                    {i < 3 && <div className="w-px flex-1 mt-1" style={{ background: 'var(--border)' }} />}
                  </div>
                  <div className="pb-3">
                    <div className="text-sm font-body font-medium text-white">{label}</div>
                    <div className="text-xs font-mono mt-0.5" style={{ color: 'var(--muted)' }}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Reference previews */}
            {character && (
              <div
                className="rounded-2xl p-5 border"
                style={{ background: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <h3 className="font-mono text-xs uppercase tracking-widest mb-3" style={{ color: 'var(--muted)' }}>
                  🔒 Your Locked Identity
                </h3>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { url: character.frontUrl, label: 'Front' },
                    { url: character.backUrl, label: 'Back' },
                    { url: character.leftUrl, label: 'Left' },
                    { url: character.rightUrl, label: 'Right' },
                  ].map(({ url, label }) => (
                    <div key={label} className="flex flex-col gap-1">
                      <div className="relative rounded-lg overflow-hidden" style={{ aspectRatio: '2/3' }}>
                        <Image src={url} alt={label} fill className="object-cover" sizes="80px" />
                      </div>
                      <span className="text-center text-xs font-mono" style={{ color: 'var(--muted)' }}>
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results */}
        {result && (
          <div className="fade-up fade-up-1">
            <ResultGallery images={result.outputUrls} niche={result.niche} />
          </div>
        )}
      </main>
    </>
  );
}
