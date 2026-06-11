'use client';

import { useState, useEffect } from 'react';
import { IconSparkles } from '@/components/icons/Icons';

interface LoadingOverlayProps {
  message?: string;
}

const PIPELINE_STEPS = [
  { label: 'Analyzing inputs', desc: 'Processing your scene description' },
  { label: 'Crafting prompt', desc: 'Gemini engineering the perfect prompt' },
  { label: 'Generating scenes', desc: 'SDXL creating 4 unique variations' },
  { label: 'Finalizing', desc: 'Uploading and locking identity' },
];

export default function LoadingOverlay({
  message = 'Creating your scenes',
}: LoadingOverlayProps) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev < PIPELINE_STEPS.length - 1 ? prev + 1 : prev));
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-6"
      style={{ background: 'rgba(8, 9, 13, 0.92)', backdropFilter: 'blur(12px)' }}
      role="dialog"
      aria-modal="true"
      aria-label="Generation in progress"
    >
      <div className="w-full max-w-md text-center animate-scale-in">
        {/* Animated orb */}
        <div className="relative w-24 h-24 mx-auto mb-8">
          <div className="absolute inset-0 rounded-full bg-gradient-to-r from-accent/20 to-accent-2/20 animate-pulse" />
          <div className="absolute inset-2 rounded-full border border-accent/30 animate-spin" style={{ animationDuration: '3s' }} />
          <div
            className="absolute inset-4 rounded-full border border-accent-2/40 animate-spin"
            style={{ animationDirection: 'reverse', animationDuration: '2s' }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-accent to-accent-2 flex items-center justify-center shadow-lg shadow-accent/30">
              <IconSparkles size={24} className="text-white" />
            </div>
          </div>
        </div>

        <h3 className="font-display text-2xl font-semibold text-text mb-2">{message}</h3>
        <p className="text-sm text-text-muted mb-10">
          This usually takes 30–60 seconds. Your model identity stays locked.
        </p>

        {/* Pipeline steps */}
        <div className="space-y-3 text-left">
          {PIPELINE_STEPS.map((step, i) => {
            const isActive = i === activeStep;
            const isComplete = i < activeStep;

            return (
              <div
                key={step.label}
                className={`
                  flex items-center gap-4 px-4 py-3 rounded-xl border transition-all duration-500
                  ${isActive ? 'bg-accent/5 border-accent/30' : ''}
                  ${isComplete ? 'bg-success/5 border-success/20 opacity-60' : ''}
                  ${!isActive && !isComplete ? 'border-border bg-surface/50 opacity-40' : ''}
                `}
              >
                <div
                  className={`
                    w-2 h-2 rounded-full flex-shrink-0 transition-all duration-300
                    ${isActive ? 'bg-accent shadow-lg shadow-accent/50 scale-125' : ''}
                    ${isComplete ? 'bg-success' : ''}
                    ${!isActive && !isComplete ? 'bg-text-muted' : ''}
                  `}
                />
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-medium ${isActive ? 'text-text' : 'text-text-secondary'}`}>
                    {step.label}
                  </p>
                  {isActive && <p className="text-xs text-text-muted mt-0.5">{step.desc}</p>}
                </div>
                {isActive && (
                  <div className="flex gap-1">
                    {[0, 1, 2].map((dot) => (
                      <div
                        key={dot}
                        className="w-1 h-1 rounded-full bg-accent animate-pulse"
                        style={{ animationDelay: `${dot * 200}ms` }}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
