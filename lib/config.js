// ── Site configuration ────────────────────────────────────────────────
// FORMSPREE_ENDPOINT: where signup submissions are sent (they arrive in
// your email inbox). The endpoint comes from an env var so the repo can
// be committed/shared without baking in your form ID:
//   - locally: set NEXT_PUBLIC_FORMSPREE_ENDPOINT in .env.local (see .env.example)
//   - on Vercel: set the same variable in Project Settings → Environment Variables
// If unset, the form shows a friendly "call to sign up" message instead.
export const FORMSPREE_ENDPOINT =
  process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT || "https://formspree.io/f/YOUR_FORM_ID";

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

// Shirt photos shown in the "Tournament Shirts" section. To use real
// photos, drop the image files in public/shirts/ and update the src
// paths below (any web image format works — .jpg, .png, .webp, .svg).
export const SHIRTS = [
  { src: "/shirts/shirt-front.svg", label: "Front", alt: "Tournament shirt — front" },
  { src: "/shirts/shirt-back.svg", label: "Back", alt: "Tournament shirt — back" },
];
