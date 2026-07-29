// ── Site configuration ────────────────────────────────────────────────
// FORMSPREE_ENDPOINT: where signup submissions are sent (they arrive in
// your email inbox). The endpoint comes from an env var so the repo can
// be committed/shared without baking in your form ID:
//   - locally: set NEXT_PUBLIC_FORMSPREE_ENDPOINT in .env.local (see .env.example)
//   - on Vercel: set the same variable in Project Settings → Environment Variables
// If unset, the form shows a friendly "call to sign up" message instead.
export const FORMSPREE_ENDPOINT =
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "https://formspree.io/f/YOUR_FORM_ID";

// Merch shown in the "Tournament Merch" section. To change the lineup,
// drop image files in public/merch/ and edit the entries below (any web
// image format works — .jpg, .png, .webp). width/height are the image's
// pixel dimensions, used by next/image to prevent layout shift.
export const MERCH = [
  {
    src: "/merch/shirt-front.jpg",
    name: "Memorial Tee",
    desc: "Crest on the chest, full tournament design across the back",
    alt: "Black t-shirt with the gold Big Al 2026 Memorial logo on the chest",
    width: 1200,
    height: 900,
  },
  {
    src: "/merch/hat-side.jpg",
    name: "Trucker Hat",
    desc: "Structured front, mesh back, stitched tournament crest",
    alt: "Black trucker hat with the gold Big Al Memorial Golf Tournament logo",
    width: 1200,
    height: 960,
  },
  {
    src: "/merch/huggie.jpg",
    name: "Can Huggie",
    desc: "Keeps the cold ones cold through all 18 — and the 19th hole",
    alt: "Black can huggie with the gold Big Al Memorial Golf Tournament logo",
    width: 1183,
    height: 1329,
  },
];

// Wide feature image shown under the merch grid.
export const MERCH_FEATURE = {
  src: "/merch/shirt-back.jpg",
  alt: "Front and back views of the Big Al Memorial Golf Tournament t-shirt",
  width: 1200,
  height: 960,
};

export const EVENT = {
  title: "Alan Handy Memorial Golf Tournament",
  year: "2026",
  date: "Saturday, October 10th, 2026",
  course: "Moweaqua Golf Course",
  courseAddress: "Moweaqua, IL",
  courseMapUrl: "https://maps.google.com/?q=Moweaqua+Golf+Course,+Moweaqua,+IL",
  format: "4-Man Scramble",
  entry: "$300 per team",
  flights: ["9:00 AM"],
  contactName: "Derek Ade",
  contactPhone: "(217) 820-8580",
  contactPhoneHref: "tel:+12178208580",
};
