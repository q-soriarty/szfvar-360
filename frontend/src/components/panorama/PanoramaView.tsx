import { usePanoramaViewer } from '@/hooks/usePanoramaViewer';
import type { PanoramaNode, PanoramaLink } from '@/types';

interface PanoramaViewProps {
  node: PanoramaNode | null;
  links?: PanoramaLink[];
  onLinkClick?: (link: PanoramaLink) => void;
}

/** Photo Sphere Viewer v5 wrapper komponens */
export function PanoramaView({ node, links, onLinkClick }: PanoramaViewProps) {
  const { containerRef } = usePanoramaViewer({ node, links, onLinkClick });

  if (!node) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-bg">
        <p className="text-text-muted">Panorama betoltese...</p>
      </div>
    );
  }

  return <div ref={containerRef} className="h-screen w-full" />;
}
