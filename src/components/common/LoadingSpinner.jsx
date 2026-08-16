import { Loader2 } from 'lucide-react';

export function LoadingSpinner({ size = 'default', text = 'Loading...' }) {
  const sizes = {
    sm: 'h-4 w-4',
    default: 'h-6 w-6',
    lg: 'h-10 w-10',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-2">
      <Loader2 className={`${sizes[size]} animate-spin text-primary`} />

      {text && <p className="text-sm text-muted-foreground">{text}</p>}
    </div>
  );
}
