# Image generation plan

Image generation is not available in this build session, so every slot below currently shows the original portfolio crop (or a restyled version of it). Nothing here has been generated yet.

## How to add a generated image
1. Generate it with the prompt below, using the listed reference files.
2. Save as `public/images/<folder>/<slot>.webp`.
3. Add `'<slot>': '<folder>'` to `src/data/generated.js`. The site then uses it automatically.
4. Compare with the reference. Reject any image that changes the neckline, sleeves, skirt, colour or embroidery.

## Never replaced
The designer photograph (about), the three fashion illustrations, the technical flats and the digital illustration and line art stay as the original artwork.

## Model and pose (applies to every full-body prompt)
Use the same model and pose as the reference poster (`poster.png`): a young woman standing three-quarter to the camera, shoulders turned slightly left, head facing forward with a calm look, arms relaxed down at her sides, hair pulled back, soft blush-pink seamless studio background. Keep the SAME girl in every image so the whole site feels like one campaign. Change only the garment (each design from the collection), the crop and the light. Do not alter the student's own photograph, which is used only in the About chapter.

Add this line to every full-body prompt: "Same model and pose as the reference poster, standing three-quarter to camera, arms relaxed at her sides, plain blush-pink studio background, wearing the garment from the garment reference exactly."

## hero-campaign
- Folder: `public/images/hero/hero-campaign.webp`
- Aspect: 3:2 or 16:9, 2400px wide
- Reference files: public/img/look-01.webp, flat-front.webp, ill-evening.webp
- Prompt: Photoreal luxury editorial fashion photograph. Keep the garment EXACTLY as in the reference image: floor-length fitted gown, square neckline, long bell sleeves, mermaid/fishtail skirt with scalloped hem, baby-pink satin/georgette, silver bead trim at neckline, bodice and hem. Do not change neckline, sleeves, skirt silhouette, colour or embroidery; add no other embellishment. Natural anatomy, realistic fabric folds, soft rose studio light, fine film grain. Same model and pose as the reference poster, standing three-quarter to camera, arms relaxed at her sides, plain blush-pink studio background, wearing the garment from the garment reference exactly. Reference: public/img/look-01.webp, flat-front.webp, ill-evening.webp. Full-length model in the pink gown in a luxurious architectural studio, soft rose atmospheric light, fabric in slow motion, dramatic directional shadows, space on the left for large type.

## insp-rose-petals
- Folder: `public/images/inspiration/insp-rose-petals.webp`
- Aspect: 4:5
- Reference files: mood-rose.webp
- Prompt: Photoreal professional photograph, soft rose studio light, fine film grain, realistic material. Reference: mood-rose.webp. Macro editorial photograph of a pink rose with dew, shallow depth of field, soft rose light.

## insp-satin-flow
- Folder: `public/images/inspiration/insp-satin-flow.webp`
- Aspect: 3:4
- Reference files: mood-satin.webp
- Prompt: Photoreal professional photograph, soft rose studio light, fine film grain, realistic material. Reference: mood-satin.webp. Flowing blush-pink satin caught mid-movement against a dark wine backdrop, glossy reflections.

## insp-silhouette-shadow
- Folder: `public/images/inspiration/insp-silhouette-shadow.webp`
- Aspect: 4:5
- Reference files: mood-silhouette.webp
- Prompt: Photoreal professional photograph, soft rose studio light, fine film grain, realistic material. Reference: mood-silhouette.webp. Couture silhouette in soft window light, shadow on an ivory wall, face not shown.

## fabric-satin-macro
- Folder: `public/images/fabrics/fabric-satin-macro.webp`
- Aspect: 4:5
- Reference files: fabric-satin.webp
- Prompt: Photoreal professional photograph, soft rose studio light, fine film grain, realistic material. Reference: fabric-satin.webp. Professional textile photograph of pink satin, raking light, visible weave and sheen.

## fabric-chiffon-macro
- Folder: `public/images/fabrics/fabric-chiffon-macro.webp`
- Aspect: 4:5
- Reference files: fabric-chiffon.webp
- Prompt: Photoreal professional photograph, soft rose studio light, fine film grain, realistic material. Reference: fabric-chiffon.webp. Sheer pink chiffon in folds over a dark surface, backlit.

## fabric-organza-macro
- Folder: `public/images/fabrics/fabric-organza-macro.webp`
- Aspect: 4:5
- Reference files: fabric-organza.webp
- Prompt: Photoreal professional photograph, soft rose studio light, fine film grain, realistic material. Reference: fabric-organza.webp. Crisp pink organza with translucent edge, studio light.

## fabric-swatch-flatlay
- Folder: `public/images/fabrics/fabric-swatch-flatlay.webp`
- Aspect: 16:9
- Reference files: Palette swatches #F7C3D9 #EDA7C3 #F8C9E0 #DE8AAA #CB6C8E
- Prompt: Photoreal professional photograph, soft rose studio light, fine film grain, realistic material. Reference: Palette swatches #F7C3D9 #EDA7C3 #F8C9E0 #DE8AAA #CB6C8E. Flat-lay of five real fabric swatches in the palette colours with ivory and nude tones, top-down, soft shadow.

## process-pattern
- Folder: `public/images/process/process-pattern.webp`
- Aspect: 1:1
- Reference files: proc-pattern.webp
- Prompt: Photoreal professional photograph, soft rose studio light, fine film grain, realistic material. Reference: proc-pattern.webp. Brown pattern paper pieces with marks on a cutting table, warm side light. Do not invent measurements.

## process-cutting
- Folder: `public/images/process/process-cutting.webp`
- Aspect: 1:1
- Reference files: proc-cutting.webp
- Prompt: Photoreal professional photograph, soft rose studio light, fine film grain, realistic material. Reference: proc-cutting.webp. Scissors cutting pink fabric along pattern pieces, hands only.

## process-stitching
- Folder: `public/images/process/process-stitching.webp`
- Aspect: 1:1
- Reference files: proc-stitching.webp
- Prompt: Photoreal professional photograph, soft rose studio light, fine film grain, realistic material. Reference: proc-stitching.webp. Sewing machine stitching pink fabric, hands only, shallow depth of field.

## process-finishing
- Folder: `public/images/process/process-finishing.webp`
- Aspect: 4:5
- Reference files: proc-finishing.webp
- Prompt: Photoreal professional photograph, soft rose studio light, fine film grain, realistic material. Reference: proc-finishing.webp. Finished pink gown on a dress form being steamed and checked, studio.

## emb-neckline-macro
- Folder: `public/images/embroidery/emb-neckline-macro.webp`
- Aspect: 1:1
- Reference files: emb-beads.webp, flat-front.webp
- Prompt: Photoreal luxury editorial fashion photograph. Keep the garment EXACTLY as in the reference image: floor-length fitted gown, square neckline, long bell sleeves, mermaid/fishtail skirt with scalloped hem, baby-pink satin/georgette, silver bead trim at neckline, bodice and hem. Do not change neckline, sleeves, skirt silhouette, colour or embroidery; add no other embellishment. Natural anatomy, realistic fabric folds, soft rose studio light, fine film grain. Macro close-up of the same garment, no face needed. Reference: emb-beads.webp, flat-front.webp. Macro of silver beadwork along a square neckline on pink satin, shallow depth of field.

## emb-bodice-macro
- Folder: `public/images/embroidery/emb-bodice-macro.webp`
- Aspect: 1:1
- Reference files: emb-stone.webp
- Prompt: Photoreal luxury editorial fashion photograph. Keep the garment EXACTLY as in the reference image: floor-length fitted gown, square neckline, long bell sleeves, mermaid/fishtail skirt with scalloped hem, baby-pink satin/georgette, silver bead trim at neckline, bodice and hem. Do not change neckline, sleeves, skirt silhouette, colour or embroidery; add no other embellishment. Natural anatomy, realistic fabric folds, soft rose studio light, fine film grain. Macro close-up of the same garment, no face needed. Reference: emb-stone.webp. Macro of beaded trim at the bodice edge, thread and bead detail.

## emb-hem-macro
- Folder: `public/images/embroidery/emb-hem-macro.webp`
- Aspect: 4:3
- Reference files: emb-hem.webp, flat-back.webp
- Prompt: Photoreal luxury editorial fashion photograph. Keep the garment EXACTLY as in the reference image: floor-length fitted gown, square neckline, long bell sleeves, mermaid/fishtail skirt with scalloped hem, baby-pink satin/georgette, silver bead trim at neckline, bodice and hem. Do not change neckline, sleeves, skirt silhouette, colour or embroidery; add no other embellishment. Natural anatomy, realistic fabric folds, soft rose studio light, fine film grain. Macro close-up of the same garment, no face needed. Reference: emb-hem.webp, flat-back.webp. Macro of the scalloped beaded hem of the gown, fabric movement.

## look-runway-wide
- Folder: `public/images/collection/look-runway-wide.webp`
- Aspect: 21:9
- Reference files: look-01.webp
- Prompt: Photoreal luxury editorial fashion photograph. Keep the garment EXACTLY as in the reference image: floor-length fitted gown, square neckline, long bell sleeves, mermaid/fishtail skirt with scalloped hem, baby-pink satin/georgette, silver bead trim at neckline, bodice and hem. Do not change neckline, sleeves, skirt silhouette, colour or embroidery; add no other embellishment. Natural anatomy, realistic fabric folds, soft rose studio light, fine film grain. Same model and pose as the reference poster, standing three-quarter to camera, arms relaxed at her sides, plain blush-pink studio background, wearing the garment from the garment reference exactly. Reference: look-01.webp. Runway-inspired panoramic view of the gown, model mid-stride, long motion.

## look-portrait-01
- Folder: `public/images/collection/look-portrait-01.webp`
- Aspect: 4:5
- Reference files: look-01.webp
- Prompt: Photoreal luxury editorial fashion photograph. Keep the garment EXACTLY as in the reference image: floor-length fitted gown, square neckline, long bell sleeves, mermaid/fishtail skirt with scalloped hem, baby-pink satin/georgette, silver bead trim at neckline, bodice and hem. Do not change neckline, sleeves, skirt silhouette, colour or embroidery; add no other embellishment. Natural anatomy, realistic fabric folds, soft rose studio light, fine film grain. Same model and pose as the reference poster, standing three-quarter to camera, arms relaxed at her sides, plain blush-pink studio background, wearing the garment from the garment reference exactly. Reference: look-01.webp. Full-length vertical campaign portrait, dramatic studio background.

## look-portrait-02
- Folder: `public/images/collection/look-portrait-02.webp`
- Aspect: 4:5
- Reference files: look-02.webp
- Prompt: Photoreal luxury editorial fashion photograph. Keep the garment EXACTLY as in the reference image: floor-length fitted gown, square neckline, long bell sleeves, mermaid/fishtail skirt with scalloped hem, baby-pink satin/georgette, silver bead trim at neckline, bodice and hem. Do not change neckline, sleeves, skirt silhouette, colour or embroidery; add no other embellishment. Natural anatomy, realistic fabric folds, soft rose studio light, fine film grain. Same model and pose as the reference poster, standing three-quarter to camera, arms relaxed at her sides, plain blush-pink studio background, wearing the garment from the garment reference exactly. Reference: look-02.webp. Second garment from the collection, vertical editorial portrait, three-quarter pose.

## look-portrait-03
- Folder: `public/images/collection/look-portrait-03.webp`
- Aspect: 4:5
- Reference files: look-03.webp
- Prompt: Photoreal luxury editorial fashion photograph. Keep the garment EXACTLY as in the reference image: floor-length fitted gown, square neckline, long bell sleeves, mermaid/fishtail skirt with scalloped hem, baby-pink satin/georgette, silver bead trim at neckline, bodice and hem. Do not change neckline, sleeves, skirt silhouette, colour or embroidery; add no other embellishment. Natural anatomy, realistic fabric folds, soft rose studio light, fine film grain. Same model and pose as the reference poster, standing three-quarter to camera, arms relaxed at her sides, plain blush-pink studio background, wearing the garment from the garment reference exactly. Reference: look-03.webp. Third garment, back or side pose to show construction.

## look-detail-close
- Folder: `public/images/collection/look-detail-close.webp`
- Aspect: 1:1
- Reference files: look-detail.webp
- Prompt: Photoreal luxury editorial fashion photograph. Keep the garment EXACTLY as in the reference image: floor-length fitted gown, square neckline, long bell sleeves, mermaid/fishtail skirt with scalloped hem, baby-pink satin/georgette, silver bead trim at neckline, bodice and hem. Do not change neckline, sleeves, skirt silhouette, colour or embroidery; add no other embellishment. Natural anatomy, realistic fabric folds, soft rose studio light, fine film grain. Macro close-up of the same garment, no face needed. Reference: look-detail.webp. Close-up of embroidery and fabric on the finished garment.

## digital-textile
- Folder: `public/images/digital/digital-textile.webp`
- Aspect: 1:1
- Reference files: cad-prints.webp
- Prompt: Photoreal professional photograph, soft rose studio light, fine film grain, realistic material. Reference: cad-prints.webp. Complementary textile print in the collection palette, flat swatch, no logos.

## dev-studio-journal
- Folder: `public/images/development/dev-studio-journal.webp`
- Aspect: 3:2
- Reference files: mood board and illustrations
- Prompt: Photoreal professional photograph, soft rose studio light, fine film grain, realistic material. Reference: mood board and illustrations. Designer studio desk with sketches, swatches and beads, soft light, no readable text.

## closing-atmosphere
- Folder: `public/images/closing/closing-atmosphere.webp`
- Aspect: 16:9
- Reference files: monogram.webp
- Prompt: Photoreal professional photograph, soft rose studio light, fine film grain, realistic material. Reference: monogram.webp. Slow-moving blush satin curtain in a dark studio, empty frame for closing typography.

