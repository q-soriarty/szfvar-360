#!/bin/bash
# Letölti az összes panoráma tour.xml-t, kinyeri a CUBE típusú scene-ek mobile face URL-jeit,
# majd letölti a 6 cubemap face képet (f,r,b,l,u,d) minden scene-hez.
# Kimenet: frontend/public/assets/pano/<scene_name>/mobile_{f,r,b,l,u,d}.jpg + preview.jpg

set -euo pipefail

BASE="https://360szekesfehervar.hu"
OUT_DIR="/home/cbiro/Git/360-szfvar/frontend/public/assets/pano"
TMP_DIR="/tmp/pano-xmls"
MANIFEST="/home/cbiro/Git/360-szfvar/scripts/panorama-manifest.json"

mkdir -p "$TMP_DIR" "$OUT_DIR"

# Összes tour.xml URL
XMLS=(
  "/pano/Aba-novak_romkert/vtour/tour.xml"
  "/pano/Anna_kapolna_130727/tour.xml"
  "/pano/vodafone-sportcentrum/alba_szolnok_13_himnusz/tour.xml"
  "/pano/vodafone-sportcentrum/alba_szolnok_13_koreografia/tour.xml"
  "/pano/vodafone-sportcentrum/vtour_albauj/tour.xml"
  "/pano/Kistanacsterem/tour.xml"
  "/pano/Nagytanacsterem_anno/tour.xml"
  "/pano/Nagytanacsterem_megujulva/vtour/tour.xml"
  "/pano/Szent_Istvan_bazilika/vtour_bazilika_130728/tour.xml"
  "/pano/ciszter_1209/vtour/tour.xml"
  "/pano/Kossuth_udvar_130721/vtour/tour.xml"
  "/pano/Orajatek_130720/vtour_orajatek_130720/tour.xml"
  "/pano/Unnepi_fogadalmi_szentmise/tour.xml"
  "/pano/Szent_Istvan_ter/tour.xml"
  "/pano/Prohaszka_Ottokar_ut/vtour_prohaszka/tour.xml"
  "/pano/Varoshaz_ter/vtour_karacsonyifenyek/tour.xml"
  "/pano/Varoshaz_ter/vtour_gyereknap/tour.xml"
  "/pano/II_Janos_Pal_ter/vtour_bazilika_homlokzata_2011/tour.xml"
  "/pano/II_Janos_Pal_ter/vtour_bazilika_ter_2013/tour.xml"
  "/pano/II_Janos_Pal_ter/vtour_megyehaz/tour.xml"
  "/pano/Zichy_liget/vtour_koriliget/tour.xml"
  "/pano/Csok_eletmu/vtour_csok_eletmu/tour.xml"
  "/pano/Csok_keptar/a_dontes/tour.xml"
  "/pano/Csok_keptar/aba_novak/tour.xml"
  "/pano/Csok_keptar/vtour_aba_novak_panno/tour.xml"
  "/pano/Imre/vtour_szent_imre_2013/tour.xml"
  "/pano/Puspoki_palota/vtour_puspoki_palota/tour.xml"
  "/pano/Ractemplom_2012/vtour_ractemplom/tour.xml"
  "/pano/Varkorut/prohiliget_360_1312/vtour_prohiliget_1312/tour.xml"
  "/pano/feketesas/vtour_sas/tour.xml"
  "/pano/hiemer/vtour_hazassagkoto/tour.xml"
  "/pano/Hetedhet/vtour_heted_lent/tour.xml"
  "/pano/hiemer/vtour_reber/tour.xml"
  "/pano/hiemer/reber_19/tour.xml"
  "/pano/Fo_utca/matyas_zombori/tour.xml"
  "/pano/Fo_utca/vtour_zombori/tour.xml"
  "/pano/Pelikan_idoszaki/vtour_muvesztelep/tour.xml"
  "/pano/Pelikan_idoszaki/up_torpe/tour.xml"
  "/pano/Pelikan_idoszaki/mtoth_100/tour.xml"
  "/pano/Pelikan_idoszaki/acsa_szucs/tour.xml"
  "/pano/Budai_reformatus/vtour_budairef/tour.xml"
  "/pano/Bory/vtour_bory/tour.xml"
  "/pano/Deak_keptar/vtour_deak_allando/tour.xml"
  "/pano/Deak_keptar/schaar_2018/tour.xml"
  "/pano/Videoton_fc/vtour/tour.xml"
  "/pano/Videoton_fc/vtour_liszabon/tour.xml"
  "/pano/Repulonap_2014/vtour_2014/tour.xml"
  "/pano/Rendhaz/seuso/tour.xml"
  "/pano/Rendhaz/Seuso_2017/tour.xml"
  "/pano/eromu/tour.xml"
  "/pano/budenz/tour.xml"
  "/pano/Gorsium/Pompeji/tour.xml"
  "/pano/Orszagzaszlo_ter/pinke_2017/tour.xml"
  "/pano/Koronazasi_unnepi/vtour_istvan_13/tour.xml"
  "/pano/Varoshaza/vtour_polgarmesteri/tour.xml"
  "/pano/Varoshaza/vtour_secco/tour.xml"
  "/pano/Ocskay_Gabor_Jegcsarnok/olimpia/tour.xml"
  "/pano/Enthroners/First_0430/tour.xml"
  "/pano/Szentsebi/vtour_sebi/tour.xml"
  "/pano/Oratorony/oratorony/tour.xml"
  "/pano/Aba-novak_romkert/vtour_romkert/tour.xml"
)

FACES=(f r b l u d)
TOTAL_SCENES=0
TOTAL_DOWNLOADED=0
FAILED=()

echo "=== 360 Székesfehérvár panoráma letöltő ==="
echo "XML-ek száma: ${#XMLS[@]}"
echo ""

# JSON manifest indítása
echo "[" > "$MANIFEST"
FIRST_ENTRY=true

for xml_path in "${XMLS[@]}"; do
  xml_url="${BASE}${xml_path}"
  xml_dir=$(dirname "$xml_path")
  safe_name=$(echo "$xml_path" | sed 's|^/pano/||; s|/tour\.xml$||; s|/|__|g')
  local_xml="${TMP_DIR}/${safe_name}.xml"

  echo "--- Feldolgozás: $xml_path ---"

  # XML letöltés
  if ! curl -sf "$xml_url" -o "$local_xml" 2>/dev/null; then
    echo "  SKIP: XML nem elérhető"
    FAILED+=("$xml_path")
    continue
  fi

  # CUBE típusú scene-ek keresése mobile face-ekkel
  # Keressük: <image type="CUBE"...> ... <mobile> <cube url="..." /> blokkok
  # A scene name attribútumot is kinyerjük
  scenes=$(grep -oP 'scene name="\K[^"]+' "$local_xml" 2>/dev/null || true)

  for scene_name in $scenes; do
    # Kinyerjük az adott scene blokkot
    scene_block=$(sed -n "/<scene name=\"${scene_name}\"/,/<\/scene>/p" "$local_xml" 2>/dev/null)

    # Csak CUBE típusú scene-ek (nem CYLINDER)
    if ! echo "$scene_block" | grep -q 'type="CUBE"'; then
      continue
    fi

    # Mobile cube URL kinyerése
    mobile_url=$(echo "$scene_block" | grep -oP '<cube url="\K[^"]+' | tail -1)
    if [ -z "$mobile_url" ]; then
      continue
    fi

    # Preview URL kinyerése
    preview_url=$(echo "$scene_block" | grep -oP '<preview url="\K[^"]+' || true)

    # Thumb URL kinyerése
    thumb_url=$(echo "$scene_block" | grep -oP 'thumburl="\K[^"]+' || true)

    TOTAL_SCENES=$((TOTAL_SCENES + 1))
    scene_dir="${OUT_DIR}/${scene_name}"
    mkdir -p "$scene_dir"

    echo "  Scene: ${scene_name} (CUBE + mobile)"

    # Mobile face-ek letöltése (f, r, b, l, u, d)
    all_ok=true
    for face in "${FACES[@]}"; do
      face_rel=$(echo "$mobile_url" | sed "s/%s/$face/g")
      face_url="${BASE}${xml_dir}/${face_rel}"
      face_out="${scene_dir}/mobile_${face}.jpg"

      if [ -f "$face_out" ]; then
        continue
      fi

      if curl -sf "$face_url" -o "$face_out" 2>/dev/null; then
        TOTAL_DOWNLOADED=$((TOTAL_DOWNLOADED + 1))
      else
        echo "    FAIL: mobile_${face}.jpg"
        all_ok=false
      fi
    done

    # Preview letöltése
    if [ -n "$preview_url" ] && [ ! -f "${scene_dir}/preview.jpg" ]; then
      preview_full="${BASE}${xml_dir}/${preview_url}"
      curl -sf "$preview_full" -o "${scene_dir}/preview.jpg" 2>/dev/null || true
    fi

    # Thumb letöltése
    if [ -n "$thumb_url" ] && [ ! -f "${scene_dir}/thumb.jpg" ]; then
      thumb_full="${BASE}${xml_dir}/${thumb_url}"
      curl -sf "$thumb_full" -o "${scene_dir}/thumb.jpg" 2>/dev/null || true
    fi

    # Manifest bejegyzés
    if [ "$FIRST_ENTRY" = true ]; then
      FIRST_ENTRY=false
    else
      echo "," >> "$MANIFEST"
    fi

    # Scene title kinyerése
    scene_title=$(echo "$scene_block" | grep -oP 'title="\K[^"]+' | head -1 || echo "")

    cat >> "$MANIFEST" <<ENTRY
  {
    "sceneId": "${scene_name}",
    "title": "${scene_title}",
    "xmlSource": "${xml_path}",
    "faces": "/assets/pano/${scene_name}/mobile_{face}.jpg",
    "preview": "/assets/pano/${scene_name}/preview.jpg",
    "hasMobile": ${all_ok}
  }
ENTRY

    if $all_ok; then
      echo "    OK (6 face + preview)"
    fi
  done
done

echo "]" >> "$MANIFEST"

echo ""
echo "=== Összegzés ==="
echo "CUBE scene-ek: $TOTAL_SCENES"
echo "Letöltött face-ek: $TOTAL_DOWNLOADED"
echo "Sikertelen XML-ek: ${#FAILED[@]}"
if [ ${#FAILED[@]} -gt 0 ]; then
  printf '  - %s\n' "${FAILED[@]}"
fi
echo "Manifest: $MANIFEST"
echo "Képek: $OUT_DIR"
