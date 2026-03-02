import {
  MapPin,
  Landmark,
  Church,
  Castle,
  Trees,
  Building,
  TrainFront,
  Waves,
  Clock,
  Trophy,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { CheckpointIcon } from '@/types';

/** Lucide ikon nev -> komponens lekepezes */
export const CHECKPOINT_ICONS: Record<CheckpointIcon, LucideIcon> = {
  'map-pin': MapPin,
  landmark: Landmark,
  church: Church,
  castle: Castle,
  trees: Trees,
  building: Building,
  'train-front': TrainFront,
  waves: Waves,
  clock: Clock,
  trophy: Trophy,
};

/** Alapertelmezett ikon ha az adatbazisban ismeretlen nev van */
export const DEFAULT_ICON: LucideIcon = MapPin;

export function getCheckpointIcon(name: string): LucideIcon {
  return CHECKPOINT_ICONS[name as CheckpointIcon] ?? DEFAULT_ICON;
}
