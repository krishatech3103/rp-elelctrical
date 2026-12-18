# Service thumbnails

Generated with the built-in `image_gen` tool, then resized to 224 × 224 pixels and saved as WebP. The cards display them at 112 × 84 pixels with a centered crop, lazy loading, asynchronous decoding and descriptive alt text. These are illustrative service images, not photographs of completed RP Electrical projects.

Final assets in this directory:

- `home-building.webp`: home switches and a modular electrical outlet.
- `commercial-corporate.webp`: office interior and ceiling lighting.
- `industrial.webp`: closed electrical control cabinet in a workshop.
- `inverter.webp`: home inverter and enclosed backup battery.
- `geyser.webp`: wall-mounted electric storage geyser.
- `tv.webp`: wall-mounted flat-screen television.

## Prompts

TV image:

> Create one photorealistic square website service thumbnail showing a modern slim flat-screen television mounted cleanly on a pale blue-gray living-room wall, a subtle navy and warm orange accent in the room, television screen showing a calm abstract landscape, realistic product photography, natural daylight, crisp clear recognizable TV subject large and centered with comfortable margins, uncluttered, no people, no writing, no logo, no watermarks. This is a small thumbnail for an electrician's TV installation service, not a banner or collage. Save the generated image for use in the current website project.

Each other image uses this prompt, substituting its subject and filename stem below:

> Create one photorealistic square website service thumbnail showing {subject}. Realistic product and interior photography, soft natural daylight, crisp clearly recognizable large centered main subject with comfortable margins, uncluttered composition. No people, no writing, no logos, no watermark. This is a small image for an electrician's {filename stem} service card, not a banner or collage. Match a clean blue-and-orange electrical service website. Save generated image for the current website project.

Subjects:

- **home-building**: a neat white electrical switchboard with clean modular switches on a pale blue-gray wall in a bright contemporary Indian apartment, a softly blurred comfortable home interior behind it, a subtle navy and warm orange room accent
- **commercial-corporate**: a modern small office interior with two clean desks, ceiling LED lights, tidy electrical outlets, pale blue-gray walls, subtle navy chairs and a warm orange accessory, no people, recognizable office context
- **industrial**: a closed modern industrial electrical control cabinet with generic indicator lights and neat external conduit in a tidy workshop, pale blue-gray and navy colors with a subtle warm orange safety accent, safe intact closed cabinet with no exposed wiring
- **inverter**: a compact modern home power inverter with a small generic front control panel beside a single enclosed inverter battery, a tidy safe installation in a pale blue-gray utility corner, navy inverter casing and a small warm orange accent, no open terminals
- **geyser**: a compact modern white cylindrical electric water heater (Indian household storage geyser) securely mounted high on a pale blue-gray bathroom wall, small hot and cold pipe connections underneath, subtle navy and warm orange accessories, unmistakably a water heater
