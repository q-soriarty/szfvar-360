import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, Navigation } from 'lucide-react';

interface PanoramaHUDProps {
  checkpointName: string;
  nodeName: string;
  latitude?: number | null;
  longitude?: number | null;
}

/** Felso sav a panorama nezetben: helyszin nev + gombok */
export function PanoramaHUD({ checkpointName, nodeName, latitude, longitude }: PanoramaHUDProps) {
  const navigate = useNavigate();

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-card/85 backdrop-blur-sm border-b border-accent/20">
      <div className="flex items-center justify-between px-4 py-2">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/')}
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-text-muted hover:text-text cursor-pointer transition-colors duration-200 rounded-lg hover:bg-accent/10"
            aria-label="Vissza a terkephez"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="font-heading text-accent text-lg leading-tight">
              {checkpointName}
            </h1>
            <span className="text-text-muted text-sm">{nodeName}</span>
          </div>
        </div>
        <div className="flex gap-1">
          <button
            className="min-w-[44px] min-h-[44px] flex items-center justify-center text-text-muted hover:text-text cursor-pointer transition-colors duration-200 rounded-lg hover:bg-accent/10"
            aria-label="Megosztas"
          >
            <Share2 size={18} />
          </button>
          {latitude && longitude && (
            <a
              href={`https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`}
              target="_blank"
              rel="noopener noreferrer"
              className="min-w-[44px] min-h-[44px] flex items-center justify-center text-text-muted hover:text-text transition-colors duration-200 rounded-lg hover:bg-accent/10"
              aria-label="Utvonaltervezes"
            >
              <Navigation size={18} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
