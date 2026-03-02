import { useEffect, useRef } from 'react';
import { Viewer } from '@photo-sphere-viewer/core';
import type { PanoramaNode, PanoramaLink } from '@/types';

interface UsePanoramaViewerOptions {
  node: PanoramaNode | null;
  links?: PanoramaLink[];
  onLinkClick?: (link: PanoramaLink) => void;
}

/**
 * React hook a Photo Sphere Viewer v5 inicializalasahoz.
 * Kezeli a viewer eletciklust (create/update/destroy).
 */
export function usePanoramaViewer({
  node,
  links: _links,
  onLinkClick: _onLinkClick,
}: UsePanoramaViewerOptions) {
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<Viewer | null>(null);

  useEffect(() => {
    if (!containerRef.current || !node) return;

    // Create viewer
    const viewer = new Viewer({
      container: containerRef.current,
      panorama: node.image_path,
      defaultYaw: `${node.default_yaw}deg`,
      defaultPitch: `${node.default_pitch}deg`,
      defaultZoomLvl: node.default_fov,
      navbar: ['zoom', 'fullscreen'],
    });

    viewerRef.current = viewer;

    // TODO: Add markers plugin for navigation arrows
    // TODO: Add links as markers with click handlers

    return () => {
      viewer.destroy();
      viewerRef.current = null;
    };
  }, [node]);

  return { containerRef, viewerRef };
}
