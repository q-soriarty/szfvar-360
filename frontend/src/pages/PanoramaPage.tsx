import { useParams } from 'react-router-dom';
import { PanoramaView } from '@/components/panorama/PanoramaView';
import { PanoramaHUD } from '@/components/panorama/PanoramaHUD';
import { PanoramaMinimap } from '@/components/panorama/PanoramaMinimap';

/** Panorama nezet - 360 fokos foto megjelenitese */
export function PanoramaPage() {
  const { checkpointId: _checkpointId, nodeId: _nodeId } = useParams();

  // TODO: Fetch checkpoint & node data from API
  // TODO: Fetch links for current node

  return (
    <div className="relative">
      <PanoramaHUD checkpointName="Helyszin" nodeName="Nézet" />
      <PanoramaView node={null} />
      <PanoramaMinimap nodes={[]} activeNodeId={null} onNodeSelect={() => {}} />
    </div>
  );
}
