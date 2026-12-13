# Town pattern for Security Asapp (short design)

## Why
The topographic pattern doesn't read as a map, and the app feels too soft. The brand pattern should show a neighbourhood that feels safe. Logo, brand, colours, screen layouts and the orange big button stay as they are.

## What changes
- A new isometric 3D town tile replaces the topographic pattern everywhere `PatternSurface` / `.asp-pattern` is used: main screen headers, welcome and message screens, profile and notification pages, sign-up welcome art.
- The town (no river): terraced houses, flats, a spire, domes, squares, street trees, lamps and cars. Beige and cream walls and orange roofs from the existing palette, mixed with light grey and dark slate, as approved in the redesign directions preview (option C).
- The tile is 800 × 400 px, repeats seamlessly and never scales (same rule as before).

## Tones
- `cream` (default), `white`, `peach`: show the beige town.
- `navy` (security intervention header): the same town redrawn in navy tones, low contrast, so white text stays readable. My call, since a beige town would clash there.
- The blue "intervention in progress" header keeps its blue colour over the town. My call.

## Approaches considered
1. **Swap the pattern only** (chosen): smallest change, visible across the app at once.
2. Swap plus a night town for emergency screens: more restyling, deferred.
3. Swap plus a living, animated town: battery cost and distraction, rejected for now.

## Left to the builder
- The town is a full-colour image, not a one-colour mask like the old tile, so `.asp-pattern` switches from `mask` to `background-image`. `--asp-pattern-ink` stops applying; `--asp-pattern-url` keeps working as the override.
- Keep the generator script in the repo (`scripts/town-pattern.py`) so the tile can be redrawn.
- Check the main, welcome, profile and security intervention screens on a phone viewport for text contrast over the town; add a soft veil behind text where needed.
- Update the design system artifact and the prototype preview after merging.
