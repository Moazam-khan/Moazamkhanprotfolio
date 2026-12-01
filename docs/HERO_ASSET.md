# Hero portrait cutout

Tool: built-in image_gen image editing (background-extraction).

Source: public/assets/moazam.jpg. The original image is retained. Other portraits, including the About page image, keep their existing source.

Selected generated file: C:/Users/hp/.codex/generated_images/01a19b0b-d7e6-7201-915b-3098545cf86d/exec-2251673e-1f16-45cd-b964-438499cb4e45.png

Project asset: docs/assets/moazam-cutout.webp (1100 × 996; alpha preserved). Converted to WebP for delivery.

## Final edit prompt

Use case: background-extraction. Asset type: colorful portfolio hero portrait cutout. Image 1 is the EDIT TARGET, an existing real photograph of Moazam Khan. Remove only the outdoor background, lawn, trees, sky, and other people. Return a genuinely transparent alpha background. Preserve the person's exact identity, face, expression, eyes, hair, skin texture, facial hair, pose, and black shirt; do not beautify, smooth, repaint, relight, recolor, or stylize the subject. Retain natural original colors. Frame as a centered head-and-upper-torso portrait, including the complete hair, shoulders and upper chest, cropped around the lower chest. Clean natural hair and clothing edges. No text, no border, no shadow, no artificial rim light, no decorative effects, no new background. The objective is a faithful cutout of the existing photograph, not a regenerated portrait.

## Active portrait replacement

The owner supplied a new suit portrait and requested replacing the previous hero picture. The active hero now references docs/assets/moazam-suit.jpg, copied byte-for-byte from the uploaded JPEG. The previous cutout is no longer used in the hero. Framing and edge fading use CSS; this replacement image was not AI edited.

## AI-enhanced suit portrait

At the owner's request for a clearer, higher-quality hero picture, the supplied docs/assets/moazam-suit.jpg was used as the sole edit target in the built-in image_gen tool. The original upload is preserved.

Active project asset: public/images/moazam-suit-hd.webp — 1065 × 1476, 224496 bytes, alpha transparency preserved. This is an AI-enhanced restoration, not an assertion that the original photograph contained recoverable detail at that resolution.

Generated source: C:/Users/hp/.codex/generated_images/01a19b0b-d7e6-7201-915b-3098545cf86d/exec-8b99899c-fba8-4dcf-b03a-f9e67c385c8c.png

### Final enhancement prompt

Use case: identity-preserve photo restoration and background-extraction. Image 1 is the ONLY edit target: the supplied photograph of the real person wearing a black suit, white shirt, dotted black tie, with hands on hips, looking toward the viewer's right. Create a clean high-resolution, realistically detailed restoration for a portfolio hero, targeting approximately 2048 pixels on the long edge if supported. Remove the whiteboard, room walls, writing, and other background elements completely and return genuine transparent alpha. Preserve the exact same person and recognizable facial proportions, nose, eyebrows, eyes, hairline, moustache, expression, gaze direction, body proportions, hands-on-hips pose, suit, shirt, tie, pocket details, and natural colors. Keep the camera angle and framing from the full head to the waist/hips, with minimal empty margin above the hair. Improve clarity, reduce compression noise, and gently recover natural hair and fabric texture; do not create a different face, beauty-retouch, smooth skin unnaturally, change age, alter hairstyle, alter anatomy, add accessories, or invent extra garment details. Keep the result photographic rather than illustrated or cartoon-like. Natural restrained sharpening, no halos. No text, watermark, border, glow, shadow, or new background.

## Retired source files

The cutout and the original suit upload are no longer referenced by any page. They moved from `public/images/` to `docs/assets/`, so they stay in the repository as source material but are no longer deployed with the site. The active portrait remains `public/images/moazam-suit-hd.webp`.
