#!/bin/bash
# Generate gallery images (alternate angle + macro detail) for each crown,
# using each product's main image as the reference via z-ai image-edit.
set -u
cd /home/z/my-project
OUT=public/products/gallery
mkdir -p "$OUT"
LOG=scripts/gallery-gen.log
: > "$LOG"

gen() { # gen <input> <output> <prompt> <size>
  local in="$1" out="$2" prompt="$3" size="$4"
  if [ -s "$out" ]; then echo "SKIP $out" >> "$LOG"; return 0; fi
  for attempt in 1 2 3; do
    echo "[$(date +%H:%M:%S)] gen($attempt): $out" >> "$LOG"
    if z-ai image-edit -p "$prompt" -i "$in" -o "$out" -s "$size" >> "$LOG" 2>&1; then
      if [ -s "$out" ]; then echo "OK $out" >> "$LOG"; return 0; fi
    fi
    sleep 3
  done
  echo "FAIL $out" >> "$LOG"
  return 1
}

KEEP="keep the crown design, beadwork pattern, materials and colours exactly identical to the reference image, no text, no watermark"

# ── 1. Sovereign Adé — royal blue velvet, gold beadwork, amber finial ──
gen public/products/ade-sovereign.jpg "$OUT/sovereign-angle.png" \
 "Photograph the exact same royal blue velvet royal crown with gold beadwork and an amber cross finial from a slightly different three-quarter angle, standing on deep red velvet, dark moody palace background with a warm museum spotlight, luxury product photography, $KEEP" 864x1152
gen public/products/ade-sovereign.jpg "$OUT/sovereign-detail.png" \
 "Extreme close-up macro photograph of the gold beadwork and amber cross finial on the same royal blue velvet royal crown, shallow depth of field, dark background, warm spotlight, luxury craft photography, $KEEP" 1024x1024

# ── 2. Ivory Ancestor — white beads + shell appliqué + staff ──
gen public/products/ade-ancestor.jpg "$OUT/ancestor-angle.png" \
 "Photograph the exact same white beaded dome crown with seashell appliqué motifs and its white beaded ceremonial staff from a slightly different three-quarter angle, resting on dark brown fur, dark background, warm museum spotlight, luxury product photography, $KEEP" 864x1152
gen public/products/ade-ancestor.jpg "$OUT/ancestor-detail.png" \
 "Extreme close-up macro photograph of the white seed beads and cowrie seashell appliqué heart on the same white beaded dome crown, shallow depth of field, dark background, warm spotlight, luxury craft photography, $KEEP" 1024x1024

# ── 3. Coral Rite — white shell crown, openwork finial, fur brim ──
gen public/products/ade-coral.jpg "$OUT/coral-angle.png" \
 "Photograph the exact same white seashell royal crown with its openwork shell finial and fur brim from a slightly different three-quarter angle, displayed on a dark velvet pedestal against a black studio background, dramatic warm spotlight, luxury product photography, $KEEP" 864x1152
gen public/products/ade-coral.jpg "$OUT/coral-detail.png" \
 "Extreme close-up macro photograph of the hand-set white seashells and openwork shell finial on the same seashell royal crown, shallow depth of field, dark background, warm spotlight, luxury craft photography, $KEEP" 1024x1024

# ── 4. Crimson Regalia — crimson velvet, jewelled cross, crystal band ──
gen public/products/ade-crimson.jpg "$OUT/crimson-angle.png" \
 "Photograph the exact same crimson red velvet royal crown with its jewelled cross face and gold rhinestone band from a slightly different three-quarter angle, on black velvet, black background with a warm museum spotlight, luxury product photography, $KEEP" 864x1152
gen public/products/ade-crimson.jpg "$OUT/crimson-detail.png" \
 "Extreme close-up macro photograph of the jewelled crystal cross and sparkling rhinestone band on the same crimson red velvet royal crown, shallow depth of field, black background, warm spotlight, luxury craft photography, $KEEP" 1024x1024

# ── 5. Jade Heirloom — pale jade beads, orb finial, staff ──
gen public/products/ade-jade.jpg "$OUT/jade-angle.png" \
 "Photograph the exact same pale jade beaded royal crown with its orb finial and matching beaded ceremonial staff from a slightly different three-quarter angle, on a royal blue tasselled presentation chest, dark background, warm museum spotlight, luxury product photography, $KEEP" 864x1152
gen public/products/ade-jade.jpg "$OUT/jade-detail.png" \
 "Extreme close-up macro photograph of the pale jade seed beadwork and orb finial on the same beaded royal crown, shallow depth of field, dark background, warm spotlight, luxury craft photography, $KEEP" 1024x1024

echo "DONE $(date +%H:%M:%S)" >> "$LOG"
