interface LoadingSpinnerProps {
  message?: string;
}

export function LoadingSpinner({ message = 'Betoltes...' }: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
      <span className="text-text-muted text-sm">{message}</span>
    </div>
  );
}
