/**
 * Lokáció → panoráma scene összerendelés.
 * A locations.ts ID-kat köti össze a letöltött cubemap scene mappákkal.
 * Minden scene: 6 cubemap face (mobile_f/r/b/l/u/d.jpg) a /assets/pano/<sceneId>/ alatt.
 *
 * Ha egy lokációhoz több scene tartozik, az első az alapértelmezett (entry point).
 */

export interface PanoramaScene {
  sceneId: string;
  title: string;
}

/** locationId → scene lista (első = entry point) */
export const PANORAMA_MAP: Record<number, PanoramaScene[]> = {
  // 1 - Nemzeti Emlékhely (Romkert)
  1: [
    { sceneId: 'scene_a_romkert_abanovak_c_360', title: 'Aba-Novák seccó — középen' },
    { sceneId: 'scene_b_romkert_abanovak_bal_360', title: 'Aba-Novák seccó — bal oldal' },
    { sceneId: 'scene_a_romkert_2_360_1307', title: 'Romkert' },
    { sceneId: 'scene_b_romkert_1_360_1307', title: 'Romkert — bejárat' },
  ],

  // 2 - Szent Anna Kápolna
  2: [
    { sceneId: 'scene_anna_kapolna_130727', title: 'Szent Anna Kápolna' },
  ],

  // 3 - Alba Regia Sportcsarnok
  3: [
    { sceneId: 'scene_alba_szolnok_himnusz', title: 'Himnusz' },
    { sceneId: 'scene_alba_koreografia', title: 'Koreográfia' },
    { sceneId: 'scene_alba_uj_360', title: 'Alba Fehérvár meccs' },
  ],

  // 4 - Városháza
  4: [
    { sceneId: 'scene_polgarmesteri_360_equi', title: 'Polgármesteri iroda' },
    { sceneId: 'scene_secco_360', title: 'Seccó' },
    { sceneId: 'scene_kistanacs', title: 'Kistanácsterem' },
    { sceneId: 'scene_nagytanacs', title: 'Nagytanácsterem (régi)' },
    { sceneId: 'scene_nagytanacs_360', title: 'Nagytanácsterem (megújulva)' },
  ],

  // 5 - Szent István Székesegyház
  5: [
    { sceneId: 'scene_bazilika_ter_360', title: 'Bazilika tér' },
  ],

  // 6 - Ciszterci templom
  6: [
    { sceneId: 'scene_ciszterci_360_1209', title: 'Ciszterci templom belső' },
  ],

  // 7 - Kossuth utca belső udvar
  7: [
    { sceneId: 'scene_kossuth_udvar_130721', title: 'Belső udvar' },
    { sceneId: 'scene_orajatek_130720', title: 'Órajáték' },
  ],

  // 10 - Szent István tér
  10: [
    { sceneId: 'scene_istvan_ter_1307', title: 'Szent István tér' },
    { sceneId: 'scene_koronazasi_130813', title: 'Koronázási ünnepség' },
  ],

  // 11 - Prohászka templom
  11: [
    { sceneId: 'scene_prohi__oltar_360_equi', title: 'Oltár' },
    { sceneId: 'scene_prohi_bal_360_equi', title: 'Bal oldal' },
  ],

  // 12 - Városház tér
  12: [
    { sceneId: 'scene_karacsony_kod_360', title: 'Karácsonyi fények' },
    { sceneId: 'scene_gyereknap_360_1305', title: 'Gyereknap' },
  ],

  // 13 - II. János Pál pápa tér
  13: [
    { sceneId: 'scene_bazilika_ter_360', title: 'Bazilika tér' },
    { sceneId: 'scene_megyehaz_ter_360_equi', title: 'Megyeháza tér' },
    { sceneId: 'scene_1_szentjobb_lent_02_panorama', title: 'Szentjobb — lent' },
    { sceneId: 'scene_2_szentjobb_fennt_02_panorama', title: 'Szentjobb — fent' },
  ],

  // 14 - Zichy Liget
  14: [
    { sceneId: 'scene_koriliget_360_01', title: 'Zichy Liget' },
  ],

  // 15 - Csók István képtár
  15: [
    { sceneId: 'scene_csok_fsz_1_2500', title: 'Földszint 1' },
    { sceneId: 'scene_csok_fsz_2_2500', title: 'Földszint 2' },
    { sceneId: 'scene_csok_fsz_3_2500', title: 'Földszint 3' },
    { sceneId: 'scene_csok_fsz_4_2500', title: 'Földszint 4' },
    { sceneId: 'scene_aa_01_360', title: 'A Döntés kiállítás 1' },
    { sceneId: 'scene_ab_02_360', title: 'A Döntés kiállítás 2' },
    { sceneId: 'scene_ac_03_360', title: 'A Döntés kiállítás 3' },
    { sceneId: 'scene_aba_001', title: 'Aba-Novák terem 1' },
    { sceneId: 'scene_panno_8000', title: 'Aba-Novák pannó' },
  ],

  // 16 - Szent Imre templom
  16: [
    { sceneId: 'scene_imre_360', title: 'Szent Imre templom' },
  ],

  // 17 - Püspöki Székház
  17: [
    { sceneId: 'scene_puspoki_360', title: 'Püspöki palota' },
  ],

  // 18 - Szerb ortodox templom
  18: [
    { sceneId: 'scene_ractemplom_2012_equi', title: 'Szerb ortodox templom' },
  ],

  // 19 - Várkörút
  19: [
    { sceneId: 'scene_prohiliget_360_1312', title: 'Prohászka liget' },
  ],

  // 20 - Fekete Sas
  20: [
    { sceneId: 'scene_oratorony_00', title: 'Óra torony' },
  ],

  // 21 - Hiemer-Font-Caraffa
  21: [
    { sceneId: 'scene_hazassag_1_360', title: 'Házasságkötő terem 1' },
    { sceneId: 'scene_hazassag_2_360', title: 'Házasságkötő terem 2' },
    { sceneId: 'scene_reber_360', title: 'Réber galéria' },
    { sceneId: 'scene_01_reber_19', title: 'Réber 2019 — 1' },
    { sceneId: 'scene_1_lent_360', title: 'Hetedhét — lent 1' },
    { sceneId: 'scene_2_lent_360', title: 'Hetedhét — lent 2' },
  ],

  // 22 - Szent Sebestyén templom
  22: [
    { sceneId: 'scene_oltar_sebi_360', title: 'Oltár' },
    { sceneId: 'scene_sebi_bal_360', title: 'Bal oldal' },
  ],

  // 23 - Fő utca
  23: [
    { sceneId: 'scene_matyas_360', title: 'Mátyás szobor' },
    { sceneId: 'scene_zombori_360', title: 'Zombori galéria' },
  ],

  // 24 - Pelikán Galéria
  24: [
    { sceneId: 'scene_pelikan_1_360', title: 'Művésztelep 1' },
    { sceneId: 'scene_pelikan_2_360', title: 'Művésztelep 2' },
    { sceneId: 'scene_up_torpe_1', title: 'Up! Törpe 1' },
    { sceneId: 'scene_up_torpe_2', title: 'Up! Törpe 2' },
    { sceneId: 'scene_mtoth_100_01', title: 'M. Tóth 100 — 1' },
    { sceneId: 'scene_a_acsa_2020', title: 'Acsa-Szűcs 1' },
    { sceneId: 'scene_b_acsa_2020', title: 'Acsa-Szűcs 2' },
  ],

  // 25 - Budai úti református templom
  25: [
    { sceneId: 'scene_budairef_360', title: 'Református templom' },
  ],

  // 26 - Bory-vár
  26: [
    { sceneId: 'scene_borivar', title: 'Bory-vár' },
  ],

  // 27 - Városi Képtár Deák Gyűjtemény
  27: [
    { sceneId: 'scene_deak_allando_360', title: 'Állandó kiállítás' },
    { sceneId: 'scene_schaar__01', title: 'Schaár kiállítás 1' },
    { sceneId: 'scene_schaar__02', title: 'Schaár kiállítás 2' },
    { sceneId: 'scene_schaar__03', title: 'Schaár kiállítás 3' },
  ],

  // 28 - Videoton FC
  28: [
    { sceneId: 'scene_vidi_01_p_sphere', title: 'Stadion 1' },
    { sceneId: 'scene_vidi_02_p_sphere', title: 'Stadion 2' },
    { sceneId: 'scene_vidi_03_p_sphere', title: 'Stadion 3' },
    { sceneId: 'scene_vidi_04_p_sphere', title: 'Stadion 4' },
    { sceneId: 'scene_vidi_05_p_sphere', title: 'Stadion 5' },
  ],

  // 29 - Börgöndi repülőtér
  29: [
    { sceneId: 'scene_repulonap_2014', title: 'Repülőnap 2014' },
  ],

  // 30 - Ifj. Ocskay Gábor Jégcsarnok
  30: [
    { sceneId: 'scene_olimpia_21', title: 'Olimpia' },
  ],

  // 31 - Szent István Király Múzeum
  31: [
    { sceneId: 'scene_1_seuso', title: 'Seuso-kincs 1' },
    { sceneId: 'scene_s1__p_17', title: 'Seuso 2017 — 1' },
    { sceneId: 'scene_s2__p_17', title: 'Seuso 2017 — 2' },
    { sceneId: 'scene_s3__p_17', title: 'Seuso 2017 — 3' },
    { sceneId: 'scene_pinke_1_2017', title: 'Pinke kiállítás 1' },
    { sceneId: 'scene_pinke_2_2017', title: 'Pinke kiállítás 2' },
  ],

  // 32 - Fűtőerőmű
  32: [
    { sceneId: 'scene_a_futoeromu', title: 'Fűtőerőmű — kívül' },
    { sceneId: 'scene_b_futoeromu', title: 'Fűtőerőmű — belül' },
  ],

  // 34 - Budenz-ház
  34: [
    { sceneId: 'scene_budenz_1', title: 'Budenz-ház 1' },
    { sceneId: 'scene_budenz_2', title: 'Budenz-ház 2' },
    { sceneId: 'scene_budenz_3', title: 'Budenz-ház 3' },
  ],

  // 36 - Gorsium Régészeti Park
  36: [
    { sceneId: 'scene_pompeji_01_p', title: 'Pompeji kiállítás 1' },
    { sceneId: 'scene_pompeji_02_p', title: 'Pompeji kiállítás 2' },
    { sceneId: 'scene_pompeji_03_p', title: 'Pompeji kiállítás 3' },
  ],

  // 37 - Országzászló tér
  37: [
    { sceneId: 'scene_pinke_1_2017', title: 'Pinke kiállítás 1' },
    { sceneId: 'scene_pinke_2_2017', title: 'Pinke kiállítás 2' },
    { sceneId: 'scene_pinke_3_2017', title: 'Pinke kiállítás 3' },
    { sceneId: 'scene_pinke_4_2017', title: 'Pinke kiállítás 4' },
  ],
};

/** Cubemap face URL-ek generálása egy scene-hez */
export function getCubemapUrls(sceneId: string) {
  const base = `/assets/pano/${sceneId}`;
  return {
    left: `${base}/mobile_l.jpg`,
    front: `${base}/mobile_f.jpg`,
    right: `${base}/mobile_r.jpg`,
    back: `${base}/mobile_b.jpg`,
    top: `${base}/mobile_u.jpg`,
    bottom: `${base}/mobile_d.jpg`,
  };
}
