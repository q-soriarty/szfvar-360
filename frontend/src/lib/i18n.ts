export type Locale = 'hu' | 'en' | 'pl' | 'de' | 'it';

export interface Language {
  code: Locale;
  label: string;
  flag: string;
}

export const LANGUAGES: Language[] = [
  { code: 'hu', label: 'Magyar', flag: '\u{1F1ED}\u{1F1FA}' },
  { code: 'en', label: 'English', flag: '\u{1F1EC}\u{1F1E7}' },
  { code: 'de', label: 'Deutsch', flag: '\u{1F1E9}\u{1F1EA}' },
  { code: 'pl', label: 'Polski', flag: '\u{1F1F5}\u{1F1F1}' },
  { code: 'it', label: 'Italiano', flag: '\u{1F1EE}\u{1F1F9}' },
];

export const DEFAULT_LOCALE: Locale = 'hu';

type TranslationKey =
  | 'site_title'
  | 'site_subtitle'
  | 'site_stats'
  | 'hint_click'
  | 'hint_marker'
  | 'hint_start_tour'
  | 'branding_line1'
  | 'branding_line2'
  | 'cat_sacred'
  | 'cat_museum'
  | 'cat_square'
  | 'cat_historic'
  | 'cat_sport'
  | 'btn_all_locations'
  | 'btn_show_labels'
  | 'btn_hide_labels'
  | 'btn_light_mode'
  | 'btn_dark_mode'
  | 'btn_language'
  | 'pano_coming_soon'
  | 'pano_open_gmaps'
  | 'pano_close'
  | 'pano_prev'
  | 'pano_next'
  | 'crest_alt';

type Translations = Record<Locale, Record<TranslationKey, string>>;

export const translations: Translations = {
  hu: {
    site_title: 'Székesfehérvár',
    site_subtitle: 'Virtuális Városnézés',
    site_stats: '{locations} helyszín \u00B7 {scenes} panoráma',
    hint_click: 'Kattints egy',
    hint_marker: 'jelölőre',
    hint_start_tour: 'a virtuális túra indításához',
    branding_line1: 'Székesfehérvár',
    branding_line2: 'Virtuális Túra Térkép',
    cat_sacred: 'Templomok',
    cat_museum: 'Múzeum',
    cat_square: 'Terek',
    cat_historic: 'Épületek',
    cat_sport: 'Szabadidő',
    btn_all_locations: 'Összes helyszín',
    btn_show_labels: 'Utcanevek megjelenítése',
    btn_hide_labels: 'Utcanevek elrejtése',
    btn_light_mode: 'Világos mód',
    btn_dark_mode: 'Sötét mód',
    btn_language: 'Nyelv',
    pano_coming_soon: '360° panoráma hamarosan elérhető',
    pano_open_gmaps: 'Megnyitás Google Maps-ben',
    pano_close: 'Bezárás (Esc)',
    pano_prev: 'Előző nézet',
    pano_next: 'Következő nézet',
    crest_alt: 'Székesfehérvár címer',
  },
  en: {
    site_title: 'Székesfehérvár',
    site_subtitle: 'Virtual City Tour',
    site_stats: '{locations} locations \u00B7 {scenes} panoramas',
    hint_click: 'Click a',
    hint_marker: 'marker',
    hint_start_tour: 'to start the virtual tour',
    branding_line1: 'Székesfehérvár',
    branding_line2: 'Virtual Tour Map',
    cat_sacred: 'Churches',
    cat_museum: 'Museums',
    cat_square: 'Squares',
    cat_historic: 'Buildings',
    cat_sport: 'Leisure',
    btn_all_locations: 'All locations',
    btn_show_labels: 'Show street names',
    btn_hide_labels: 'Hide street names',
    btn_light_mode: 'Light mode',
    btn_dark_mode: 'Dark mode',
    btn_language: 'Language',
    pano_coming_soon: '360° panorama coming soon',
    pano_open_gmaps: 'Open in Google Maps',
    pano_close: 'Close (Esc)',
    pano_prev: 'Previous view',
    pano_next: 'Next view',
    crest_alt: 'Székesfehérvár coat of arms',
  },
  de: {
    site_title: 'Székesfehérvár',
    site_subtitle: 'Virtuelle Stadttour',
    site_stats: '{locations} Standorte \u00B7 {scenes} Panoramen',
    hint_click: 'Klicken Sie auf einen',
    hint_marker: 'Marker',
    hint_start_tour: 'um die virtuelle Tour zu starten',
    branding_line1: 'Székesfehérvár',
    branding_line2: 'Virtuelle Tour Karte',
    cat_sacred: 'Kirchen',
    cat_museum: 'Museen',
    cat_square: 'Plätze',
    cat_historic: 'Gebäude',
    cat_sport: 'Freizeit',
    btn_all_locations: 'Alle Standorte',
    btn_show_labels: 'Straßennamen anzeigen',
    btn_hide_labels: 'Straßennamen ausblenden',
    btn_light_mode: 'Heller Modus',
    btn_dark_mode: 'Dunkler Modus',
    btn_language: 'Sprache',
    pano_coming_soon: '360° Panorama demnächst verfügbar',
    pano_open_gmaps: 'In Google Maps öffnen',
    pano_close: 'Schließen (Esc)',
    pano_prev: 'Vorherige Ansicht',
    pano_next: 'Nächste Ansicht',
    crest_alt: 'Wappen von Székesfehérvár',
  },
  pl: {
    site_title: 'Székesfehérvár',
    site_subtitle: 'Wirtualne Zwiedzanie Miasta',
    site_stats: '{locations} lokalizacji \u00B7 {scenes} panoram',
    hint_click: 'Kliknij',
    hint_marker: 'znacznik',
    hint_start_tour: 'aby rozpocząć wirtualną wycieczkę',
    branding_line1: 'Székesfehérvár',
    branding_line2: 'Wirtualna Mapa Wycieczki',
    cat_sacred: 'Kościoły',
    cat_museum: 'Muzea',
    cat_square: 'Place',
    cat_historic: 'Budynki',
    cat_sport: 'Rekreacja',
    btn_all_locations: 'Wszystkie lokalizacje',
    btn_show_labels: 'Pokaż nazwy ulic',
    btn_hide_labels: 'Ukryj nazwy ulic',
    btn_light_mode: 'Tryb jasny',
    btn_dark_mode: 'Tryb ciemny',
    btn_language: 'Język',
    pano_coming_soon: 'Panorama 360° wkrótce dostępna',
    pano_open_gmaps: 'Otwórz w Google Maps',
    pano_close: 'Zamknij (Esc)',
    pano_prev: 'Poprzedni widok',
    pano_next: 'Następny widok',
    crest_alt: 'Herb Székesfehérvár',
  },
  it: {
    site_title: 'Székesfehérvár',
    site_subtitle: 'Tour Virtuale della Città',
    site_stats: '{locations} luoghi \u00B7 {scenes} panorami',
    hint_click: 'Clicca su un',
    hint_marker: 'segnaposto',
    hint_start_tour: 'per iniziare il tour virtuale',
    branding_line1: 'Székesfehérvár',
    branding_line2: 'Mappa del Tour Virtuale',
    cat_sacred: 'Chiese',
    cat_museum: 'Musei',
    cat_square: 'Piazze',
    cat_historic: 'Edifici',
    cat_sport: 'Svago',
    btn_all_locations: 'Tutti i luoghi',
    btn_show_labels: 'Mostra nomi strade',
    btn_hide_labels: 'Nascondi nomi strade',
    btn_light_mode: 'Modalità chiara',
    btn_dark_mode: 'Modalità scura',
    btn_language: 'Lingua',
    pano_coming_soon: 'Panorama 360° in arrivo',
    pano_open_gmaps: 'Apri in Google Maps',
    pano_close: 'Chiudi (Esc)',
    pano_prev: 'Vista precedente',
    pano_next: 'Vista successiva',
    crest_alt: 'Stemma di Székesfehérvár',
  },
};

/** Interpolálja a {key} placeholdereket a template stringben */
export function interpolate(
  template: string,
  params: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in params ? String(params[key]) : `{${key}}`,
  );
}
