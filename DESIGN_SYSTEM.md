# Rashri HR design system

The marketing site uses a responsive editorial design with a single brand accent, readable typography and restrained progressive motion.

## Layout
- Desktop: 12 equal, minmax columns with 24px gutters (20px on compact desktop).
- Tablet: 8 columns; mobile: 4 columns with 14px gutters.
- Desktop hero is 6/6; editorial sections use 5/7 and 7/5 spans; service cards use spans of 4.
- Content shell is capped at 1240px. Layouts collapse to full-span groups on smaller displays.

## Visual hierarchy and type scale
- Display and editorial headings: Georgia / Times New Roman fallback, normal weight.
- Body, controls and labels: system sans-serif stack.
- Display: 3.3–5.15rem desktop, responsive down to 2.6rem.
- Page title: 2.75–4.5rem; section title: 2.15–3.4rem; card title: 1.2–1.45rem.
- Lead: 1.125rem; body: 1rem; supporting text: .875rem; caption: .75rem; label: .6875rem.
- The headline, explanatory copy and single primary CTA establish the hierarchy; secondary actions are text links. Editorial headings use modest tracking and explicit word spacing; line breaks preserve whitespace in the underlying text.

## Color
- Brand accent: Rashri red (#AC2938), with darker and softer tonal variants.
- Neutrals: ink navy, cool gray, warm off-white and white.
- Neutral confirmation and red error treatments distinguish form feedback by text, not color alone.

## Motion and interaction
- Hero entrance: 70ms stagger, 660ms reveal.
- Below-fold content: once-only IntersectionObserver reveal; cards stagger by 80ms within each desktop row.
- Scroll progress bar and hero orbital visual are driven by one passive scroll listener and a batched animation-frame update. No third-party animation dependency is required.
- Button/arrow, link underline, card decoration, mobile menu and form field interactions use 180–360ms transitions.
- Reduced-motion preference removes reveal movement and hero parallax; content stays visible. Keyboard focus reveals pending elements.

## Review checklist
Confirm direct routes, desktop/tablet/mobile grid, scroll progress, staged reveals, hover/focus states, mobile menu and a synthetic preview enquiry. Preview never sends real email. Production credentials must stay in server-side environment variables. Production enquiries are addressed to Anusha.ganapathy@rashri-hr.com; SMTP authentication remains separate.
