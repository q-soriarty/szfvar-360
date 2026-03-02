import type { PanoramaNode } from '@/types';

interface PanoramaMinimapProps {
  nodes: PanoramaNode[];
  activeNodeId: number | null;
  onNodeSelect: (nodeId: number) => void;
}

/** Minimap a panorama nezetben - bal also sarokban, node-ok listaja */
export function PanoramaMinimap({ nodes, activeNodeId, onNodeSelect }: PanoramaMinimapProps) {
  return (
    <div className="fixed bottom-4 left-4 z-50 bg-card/90 backdrop-blur-sm border border-accent/20 rounded-lg p-3 max-w-[250px]">
      <div className="flex flex-wrap gap-2">
        {nodes.map((node) => (
          <button
            key={node.id}
            onClick={() => onNodeSelect(node.id)}
            className={`min-h-[44px] text-xs px-3 py-2 rounded-full border cursor-pointer transition-colors duration-200 ${
              node.id === activeNodeId
                ? 'bg-accent text-bg border-accent'
                : 'text-text-muted border-accent/20 hover:border-accent/50 hover:text-text'
            }`}
          >
            {node.name}
          </button>
        ))}
      </div>
    </div>
  );
}
