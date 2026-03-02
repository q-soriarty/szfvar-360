import type { CheckpointIcon, LocationCategory } from '@/types';

export interface LocationData {
  id: number;
  name: string;
  lat: number;
  lng: number;
  description: string;
  icon: CheckpointIcon;
  category: LocationCategory;
}

/** Lokációk a 360szekesfehervar.hu oldalról */
export const LOCATIONS: LocationData[] = [
  { id: 1, name: 'Nemzeti Emlékhely (Romkert)', lat: 47.192027, lng: 18.411669, description: 'Szent István szarkofágja és királyaink nyughelye', icon: 'landmark', category: 'museum' },
  { id: 2, name: 'Szent Anna Kápolna', lat: 47.190679, lng: 18.409845, description: 'Kápolna az Arany János utcában', icon: 'church', category: 'sacred' },
  { id: 3, name: 'Alba Regia Sportcsarnok', lat: 47.191276, lng: 18.420143, description: 'Sportcsarnok, Gáz utca 19', icon: 'trophy', category: 'sport' },
  { id: 4, name: 'Városháza', lat: 47.191156, lng: 18.409548, description: 'Székesfehérvár polgármesteri hivatala', icon: 'building', category: 'historic' },
  { id: 5, name: 'Szent István Székesegyház', lat: 47.190564, lng: 18.410293, description: 'Székesegyház, II. János Pál pápa tér', icon: 'church', category: 'sacred' },
  { id: 6, name: 'Ciszterci templom', lat: 47.192598, lng: 18.408797, description: 'Ciszterci templom a Fő utcán', icon: 'church', category: 'sacred' },
  { id: 7, name: 'Kossuth utca belső udvar', lat: 47.189999, lng: 18.411197, description: 'Belső udvar csillagászati órával', icon: 'clock', category: 'historic' },
  { id: 10, name: 'Szent István tér', lat: 47.188668, lng: 18.4119, description: 'Központi tér', icon: 'landmark', category: 'square' },
  { id: 11, name: 'Prohászka templom', lat: 47.183808, lng: 18.419075, description: 'Templom, Prohászka Ottokár út', icon: 'church', category: 'sacred' },
  { id: 12, name: 'Városház tér', lat: 47.191326, lng: 18.409736, description: 'Székesfehérvár szimbolikus középpontja', icon: 'landmark', category: 'square' },
  { id: 13, name: 'II. János Pál pápa tér', lat: 47.190313, lng: 18.409684, description: 'Székesegyház tér', icon: 'landmark', category: 'square' },
  { id: 14, name: 'Zichy Liget', lat: 47.196861, lng: 18.40845, description: 'Park pavilonnal és emlékművekkel', icon: 'trees', category: 'sport' },
  { id: 15, name: 'Csók István képtár', lat: 47.19268, lng: 18.408011, description: 'Galéria, Bartók Béla tér 1', icon: 'building', category: 'museum' },
  { id: 16, name: 'Szent Imre templom', lat: 47.191145, lng: 18.409033, description: 'Templom, Városház tér 4', icon: 'church', category: 'sacred' },
  { id: 17, name: 'Püspöki Székház', lat: 47.191689, lng: 18.409451, description: 'Püspöki palota, Városház tér 5', icon: 'building', category: 'sacred' },
  { id: 18, name: 'Szerb ortodox templom', lat: 47.190121, lng: 18.40196, description: 'Szerb ortodox templom, Rác Utca 17', icon: 'church', category: 'sacred' },
  { id: 19, name: 'Várkörút', lat: 47.192271, lng: 18.411719, description: 'Történelmi várkörút', icon: 'castle', category: 'square' },
  { id: 20, name: 'Fekete Sas', lat: 47.19297, lng: 18.409121, description: 'Patikamúzeum, Fő utca 5', icon: 'building', category: 'museum' },
  { id: 21, name: 'Hiemer-Font-Caraffa', lat: 47.19117, lng: 18.408899, description: 'Történelmi épületegyüttes, Oskola u. 2-4', icon: 'building', category: 'historic' },
  { id: 22, name: 'Szent Sebestyén templom', lat: 47.200699, lng: 18.408899, description: 'Templom, Móri út 20', icon: 'church', category: 'sacred' },
  { id: 23, name: 'Fő utca', lat: 47.193508, lng: 18.40918, description: 'Sétálóutca', icon: 'map-pin', category: 'square' },
  { id: 24, name: 'Pelikán Galéria', lat: 47.189919, lng: 18.411224, description: 'Galéria időszaki kiállításokkal', icon: 'building', category: 'museum' },
  { id: 25, name: 'Budai úti református templom', lat: 47.19484, lng: 18.45048, description: 'Református templom, Budai út 113', icon: 'church', category: 'sacred' },
  { id: 26, name: 'Bory-vár', lat: 47.210442, lng: 18.451603, description: 'Bory Jenő kastély-műterem', icon: 'castle', category: 'museum' },
  { id: 27, name: 'Városi Képtár Deák Gyűjtemény', lat: 47.19241, lng: 18.40843, description: 'Városi galéria, Oskola utca 10', icon: 'building', category: 'museum' },
  { id: 28, name: 'Videoton FC', lat: 47.17487, lng: 18.414652, description: 'Labdarúgó stadion, Csíkvári u. 10', icon: 'trophy', category: 'sport' },
  { id: 29, name: 'Börgöndi repülőtér', lat: 47.132551, lng: 18.504515, description: 'Repülőtér', icon: 'map-pin', category: 'sport' },
  { id: 30, name: 'Ifj. Ocskay Gábor Jégcsarnok', lat: 47.186602, lng: 18.442612, description: 'Jégcsarnok, Raktár utca 1', icon: 'trophy', category: 'sport' },
  { id: 31, name: 'Szent István Király Múzeum', lat: 47.193022, lng: 18.409046, description: 'Múzeum, Fő utca 6', icon: 'landmark', category: 'museum' },
  { id: 32, name: 'Fűtőerőmű', lat: 47.195469, lng: 18.419464, description: 'Erőmű, Király sor 1', icon: 'building', category: 'historic' },
  { id: 34, name: 'Budenz-ház', lat: 47.190066, lng: 18.410333, description: 'Történelmi ház, Arany János u. 12', icon: 'building', category: 'museum' },
  { id: 35, name: 'Enthroners pálya', lat: 47.183645, lng: 18.434724, description: 'Amerikaifutball pálya, Takarodó u. 1', icon: 'trophy', category: 'sport' },
  { id: 36, name: 'Gorsium Régészeti Park', lat: 47.089344, lng: 18.420665, description: 'Régészeti szabadtéri múzeum, Tác', icon: 'landmark', category: 'museum' },
  { id: 37, name: 'Országzászló tér', lat: 47.194412, lng: 18.410181, description: 'Múzeum udvar, Országzászló tér 3', icon: 'landmark', category: 'square' },
];
