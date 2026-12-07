# Brighten and warm all portfolio photos

## Goal
Give every photo in the Work portfolio a treatment like the example: brighter, cleaner whites, warmer natural tones, straight verticals. Nothing is added to or removed from the rooms.

## Steps
1. Make a version of each portfolio photo (about 38 photos across the four galleries) with:
   - more exposure and opened-up shadows, without blowing out windows or lamps
   - grey or yellow casts removed, so walls read as clean warm white
   - a gentle lift in warmth and saturation for wood, pink and textile tones
   - slight clarity, and correction of tilted or converging vertical lines where the photo needs it
2. Lay before and after pairs side by side on a contact sheet and check each one, especially the pink walls, skin-tone colours and wood floors.
3. Swap the treated photos into the Work galleries, keeping the same order, captions and enlarged viewer.
4. Check the galleries on desktop and mobile.
5. The original photos stay stored, so any photo can go back to its original.

## Technical details
- Processing runs as a Python script with Pillow and numpy: auto white balance from neutral highlights, a tone curve with shadow lift, vibrance, unsharp mask, and a perspective correction applied only to photos that are visibly tilted.
- Each treated photo is uploaded as a new CDN asset with a fresh pointer under src/assets/gallery/treated/. Imports in src/pages/Work.tsx switch to the new pointers. Old pointers are not deleted.
- The local kids-room JPGs in src/assets/gallery are treated and uploaded the same way.

## Open point
- Memory records an earlier wish for a vintage filter on Work images. That filter isn't in the site right now. This new treatment replaces that rule, and memory will be updated to match.
