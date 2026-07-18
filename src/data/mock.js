export const DEFAULT_PROMPT =
  "A professional portrait photograph of a smiling 31-year-old redheaded woman with warm brown eyes and softly tousled auburn hair framing her face. Soft natural makeup, subtle freckles across the bridge of her nose, wearing a cream linen blouse. Shot on an 85mm lens at f/1.8 with creamy bokeh of muted sage and warm beige. Soft directional lighting from the left creates gentle highlights on her cheekbones and hair; there is subtle directional lighting.";

export const MODELS = [
  { id: "fomi-v2", label: "Fomi V2" },
  { id: "fomi-pro", label: "Fomi Pro" },
  { id: "fomi-lite", label: "Fomi Lite" },
];

export const ASPECT_RATIOS = [
  { id: "1:1", label: "1:1" },
  { id: "4:5", label: "4:5" },
  { id: "16:9", label: "16:9" },
  { id: "9:16", label: "9:16" },
];

export const IMAGE_COUNTS = [1, 2, 4, 6, 8];

export const STYLES = [
  "Cinematic",
  "Editorial",
  "Natural light",
  "Film grain",
  "Studio softbox",
];

export const ADVANCED_OPTIONS = [
  { id: "seed", label: "Seed", placeholder: "Random" },
  { id: "guidance", label: "Guidance", placeholder: "7.5" },
  { id: "steps", label: "Steps", placeholder: "30" },
];

/** History thumbnails — varied subjects matching the mockup strip */
export const HISTORY_ITEMS = [
  {
    id: "h1",
    title: "Desert dunes at dusk",
    type: "image",
    src: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&fit=crop&w=200&h=200&q=80",
  },
  {
    id: "h2",
    title: "Portrait study",
    type: "image",
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80",
  },
  {
    id: "h3",
    title: "Mountain lake",
    type: "image",
    src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=200&h=200&q=80",
  },
  {
    id: "h4",
    title: "Abstract light",
    type: "image",
    src: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=200&h=200&q=80",
  },
  {
    id: "h5",
    title: "Urban night",
    type: "image",
    src: "https://images.unsplash.com/photo-1514565131-fce0801e5785?auto=format&fit=crop&w=200&h=200&q=80",
  },
  {
    id: "h6",
    title: "Forest path",
    type: "image",
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=200&h=200&q=80",
  },
  {
    id: "h7",
    title: "Still life fruit",
    type: "image",
    src: "https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&w=200&h=200&q=80",
  },
  {
    id: "h8",
    title: "Coastal cliffs",
    type: "image",
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=200&h=200&q=80",
  },
  {
    id: "h9",
    title: "Architecture detail",
    type: "image",
    src: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=200&h=200&q=80",
  },
  {
    id: "h10",
    title: "Wildlife fox",
    type: "image",
    src: "https://images.unsplash.com/photo-1474511320723-9a56873867b5?auto=format&fit=crop&w=200&h=200&q=80",
  },
  {
    id: "h11",
    title: "Floral close-up",
    type: "image",
    src: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=200&h=200&q=80",
  },
  {
    id: "h12",
    title: "Neon alley",
    type: "image",
    src: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=200&h=200&q=80",
  },
  {
    id: "h13",
    title: "Misty peaks",
    type: "image",
    src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=200&h=200&q=80",
  },
  {
    id: "h14",
    title: "Cafe interior",
    type: "image",
    src: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=200&h=200&q=80",
  },
];

/**
 * Portrait set approximating the mockup redhead subject.
 * Using Unsplash portrait photography with warm tones.
 */
export const SAMPLE_GENERATIONS = [
  {
    id: "r1",
    src: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=600&h=750&q=80",
    alt: "Portrait of a smiling woman with auburn hair, variation 1",
  },
  {
    id: "r2",
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&h=750&q=80",
    alt: "Portrait of a smiling woman with auburn hair, variation 2",
  },
  {
    id: "r3",
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&h=750&q=80",
    alt: "Portrait of a smiling woman with auburn hair, variation 3",
  },
  {
    id: "r4",
    src: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=600&h=750&q=80",
    alt: "Portrait of a smiling woman with auburn hair, variation 4",
  },
  {
    id: "r5",
    src: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=600&h=750&q=80",
    alt: "Portrait of a smiling woman with auburn hair, variation 5",
  },
  {
    id: "r6",
    src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&h=750&q=80",
    alt: "Portrait of a smiling woman with auburn hair, variation 6",
  },
  {
    id: "r7",
    src: "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=600&h=750&q=80",
    alt: "Portrait of a smiling woman with auburn hair, variation 7",
  },
  {
    id: "r8",
    src: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=600&h=750&q=80",
    alt: "Portrait of a smiling woman with auburn hair, variation 8",
  },
];

export const VIDEO_GENERATIONS = [
  {
    id: "v1",
    src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=600&h=750&q=80",
    alt: "Video frame — cinematic motion study 1",
    duration: "0:04",
  },
  {
    id: "v2",
    src: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=600&h=750&q=80",
    alt: "Video frame — cinematic motion study 2",
    duration: "0:04",
  },
  {
    id: "v3",
    src: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=600&h=750&q=80",
    alt: "Video frame — cinematic motion study 3",
    duration: "0:04",
  },
  {
    id: "v4",
    src: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=600&h=750&q=80",
    alt: "Video frame — cinematic motion study 4",
    duration: "0:04",
  },
];
