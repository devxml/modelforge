// frontend/components/LoadingOverlay.tsx
'use client';

interface LoadingOverlayProps {
  message?: string;
  subMessage?: string;
}

export default function LoadingOverlay({
  message = 'Generating your scene...',
  subMessage = 'Gemini is crafting your prompt · SDXL is painting your model',
}: LoadingOverlayProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{ background: 'rgba(10,11,15,0.92)', backdropFilter: 'blur(8px)' }}
    >
      {/* Animated ring */}
      <div className="relative w-20 h-20 mb-8">
        <div
          className="absolute inset-0 rounded-full spin"
          style={{ border: '2px solid transparent', borderTopColor: 'var(--accent)', borderRightColor: 'var(--accent2)' }}
        />
        <div
          className="absolute inset-2 rounded-full spin"
          style={{ border: '1px solid transparent', borderTopColor: 'var(--accent2)', animationDirection: 'reverse', animationDuration: '0.6s' }}
        />
        <div
          className="absolute inset-0 flex items-center justify-center text-2xl"
        >
          🎨
        </div>
      </div>

      <h3 className="font-display text-2xl text-white mb-2">{message}</h3>
      <p className="font-mono text-xs text-center px-8" style={{ color: 'var(--muted)' }}>
        {subMessage}
      </p>

      {/* Progress steps */}
      <div className="mt-8 flex gap-6">
        {['Gemini prompt', 'SDXL × 4', 'Upload'].map((step, i) => (
          <div key={step} className="flex flex-col items-center gap-1">
            <div
              className="w-2 h-2 rounded-full"
              style={{ background: i === 0 ? 'var(--accent)' : i === 1 ? 'var(--accent2)' : 'var(--muted)', opacity: i > 1 ? 0.4 : 1 }}
            />
            <span className="text-xs font-mono" style={{ color: 'var(--muted)' }}>{step}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
