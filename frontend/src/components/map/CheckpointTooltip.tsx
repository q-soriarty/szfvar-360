import { getCheckpointIcon } from '@/lib/icons';
import { Navigation, MapPin as MapPinIcon } from 'lucide-react';
import type { Checkpoint } from '@/types';

interface CheckpointTooltipProps {
  checkpoint: Checkpoint;
  onNavigate: (checkpointId: number) => void;
}

/** Hover/tap tooltip a checkpoint markernel - sotet navy panel, arany cim */
export function CheckpointTooltip({ checkpoint, onNavigate }: CheckpointTooltipProps) {
  const Icon = getCheckpointIcon(checkpoint.icon);

  return (
    <div className="bg-card/95 backdrop-blur-sm border border-accent/20 rounded-lg p-4 min-w-[200px]">
      <h3 className="font-heading text-accent text-lg mb-1 flex items-center gap-2">
        <Icon size={18} className="text-accent" strokeWidth={2} />
        {checkpoint.name}
      </h3>
      {checkpoint.description && (
        <p className="text-text-muted text-sm mb-3">{checkpoint.description}</p>
      )}
      <div className="flex gap-2">
        <button
          onClick={() => onNavigate(checkpoint.id)}
          className="flex items-center gap-1.5 bg-accent/10 border border-accent/30 text-accent text-sm px-3 py-1.5 rounded cursor-pointer hover:bg-accent/20 transition-colors duration-200"
        >
          <MapPinIcon size={14} />
          Megtekintem
        </button>
        {checkpoint.latitude && checkpoint.longitude && (
          <a
            href={`https://www.google.com/maps/dir/?api=1&destination=${checkpoint.latitude},${checkpoint.longitude}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-text-muted text-sm px-3 py-1.5 rounded hover:text-text transition-colors duration-200"
          >
            <Navigation size={14} />
            Utvonalterv
          </a>
        )}
      </div>
    </div>
  );
}
