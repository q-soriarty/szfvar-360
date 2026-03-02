import { getCheckpointIcon } from '@/lib/icons';
import type { Checkpoint as CheckpointType } from '@/types';

interface CheckpointProps {
  checkpoint: CheckpointType;
  onClick: (checkpoint: CheckpointType) => void;
}

/** Egyedi checkpoint marker a terkepen — SVG ikon, 44px touch target */
export function Checkpoint({ checkpoint, onClick }: CheckpointProps) {
  const Icon = getCheckpointIcon(checkpoint.icon);

  return (
    <button
      onClick={() => onClick(checkpoint)}
      className="checkpoint-marker flex flex-col items-center cursor-pointer group"
      aria-label={`${checkpoint.name} megnyitasa`}
    >
      <span className="w-11 h-11 rounded-full bg-accent/20 border-2 border-accent flex items-center justify-center transition-colors duration-200 group-hover:bg-accent/30 group-hover:shadow-[0_0_12px_var(--color-accent-glow)]">
        <Icon size={20} className="text-accent" strokeWidth={2} />
      </span>
      <span className="mt-1 text-xs text-text bg-card/90 px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        {checkpoint.name}
      </span>
    </button>
  );
}
