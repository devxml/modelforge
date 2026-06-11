import { IconAlertCircle, IconCheck } from '@/components/icons/Icons';

interface AlertProps {
  children: React.ReactNode;
  variant?: 'error' | 'success' | 'info';
}

const styles = {
  error: {
    container: 'bg-error/8 border-error/20 text-error',
    icon: 'text-error',
  },
  success: {
    container: 'bg-success/8 border-success/20 text-success',
    icon: 'text-success',
  },
  info: {
    container: 'bg-accent/8 border-accent/20 text-accent',
    icon: 'text-accent',
  },
};

export default function Alert({ children, variant = 'error' }: AlertProps) {
  const s = styles[variant];
  const Icon = variant === 'success' ? IconCheck : IconAlertCircle;

  return (
    <div
      role="alert"
      className={`flex items-start gap-3 px-4 py-3 rounded-xl border text-sm font-body animate-fade-in ${s.container}`}
    >
      <Icon className={`flex-shrink-0 mt-0.5 ${s.icon}`} size={16} />
      <span>{children}</span>
    </div>
  );
}
