'use client';

import { IconCheck } from '@/components/icons/Icons';

interface Step {
  number: number;
  title: string;
  description: string;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: number;
}

export default function StepIndicator({ steps, currentStep }: StepIndicatorProps) {
  return (
    <div className="flex items-center gap-2 md:gap-4">
      {steps.map((step, index) => {
        const isComplete = step.number < currentStep;
        const isCurrent = step.number === currentStep;
        const isLast = index === steps.length - 1;

        return (
          <div key={step.number} className="flex items-center gap-2 md:gap-4 flex-1 min-w-0">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`
                  flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-mono font-medium
                  transition-all duration-300
                  ${isComplete ? 'bg-success/20 text-success border border-success/30' : ''}
                  ${isCurrent ? 'bg-accent text-white shadow-lg shadow-accent/30' : ''}
                  ${!isComplete && !isCurrent ? 'bg-surface-2 text-text-muted border border-border' : ''}
                `}
              >
                {isComplete ? <IconCheck size={14} /> : step.number}
              </div>
              <div className="hidden sm:block min-w-0">
                <p className={`text-sm font-medium truncate ${isCurrent ? 'text-text' : 'text-text-secondary'}`}>
                  {step.title}
                </p>
                <p className="text-xs text-text-muted truncate">{step.description}</p>
              </div>
            </div>
            {!isLast && (
              <div
                className={`hidden md:block flex-1 h-px max-w-16 transition-colors duration-300 ${
                  isComplete ? 'bg-success/40' : 'bg-border'
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
