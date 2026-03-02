/** Lucide ikon nevek a checkpoint tipusokhoz */
export type CheckpointIcon =
  | 'map-pin'
  | 'landmark'
  | 'church'
  | 'castle'
  | 'trees'
  | 'building'
  | 'train-front'
  | 'waves'
  | 'clock'
  | 'trophy';

/** Helyszín kategória — valós besorolás */
export type LocationCategory =
  | 'sacred'      // Szakrális helyek
  | 'museum'      // Múzeumok és galériák
  | 'square'      // Terek és utcák
  | 'sport'       // Szabadidő és sport
  | 'historic';   // Történelmi épületek

/** Checkpoint - Terkepi helyszin (DB: checkpoints table) */
export interface Checkpoint {
  id: number;
  name: string;
  description: string | null;
  icon: CheckpointIcon;
  map_x: number;
  map_y: number;
  latitude: number | null;
  longitude: number | null;
  address: string | null;
  website_url: string | null;
  is_active: boolean;
  sort_order: number;
  node_count?: number;
  created_at: string;
  updated_at: string;
}

/** PanoramaNode - Nezopontok egy checkpointon belul (DB: panorama_nodes table) */
export interface PanoramaNode {
  id: number;
  checkpoint_id: number;
  name: string;
  image_path: string;
  thumbnail_path: string | null;
  default_yaw: number;
  default_pitch: number;
  default_fov: number;
  is_entry_point: boolean;
  sort_order: number;
  created_at: string;
}

/** PanoramaLink - Navigacios nyilak node-ok kozott (DB: panorama_links table) */
export interface PanoramaLink {
  id: number;
  from_node_id: number;
  to_node_id: number;
  yaw: number;
  pitch: number;
  label: string | null;
}

/** Hotspot - Informacios pont a panoramaban (DB: hotspots table, 2. fazis) */
export interface Hotspot {
  id: number;
  node_id: number;
  type: 'info' | 'image' | 'link' | 'audio' | 'video';
  yaw: number;
  pitch: number;
  title: string | null;
  content: string | null;
}

/** Settings - Rendszer beallitasok (DB: settings table) */
export interface Setting {
  setting_key: string;
  setting_value: string | null;
  updated_at: string;
}

/** API valasz formatum */
export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface ApiListResponse<T> {
  data: T[];
  total?: number;
}
