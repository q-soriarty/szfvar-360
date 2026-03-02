import { createHashRouter } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { MapPage } from './pages/MapPage';
import { PanoramaPage } from './pages/PanoramaPage';
import { NotFoundPage } from './pages/NotFoundPage';

/**
 * Hash-alapu routing (cPanel SPA kompatibilitas).
 * A hash router nem igenyel szerver oldali URL rewrite-ot.
 */
export const router = createHashRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <MapPage /> },
      { path: 'panorama/:checkpointId', element: <PanoramaPage /> },
      { path: 'panorama/:checkpointId/:nodeId', element: <PanoramaPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);
