import localFont from "next/font/local";
import "./globals.css";

const playfair = localFont({
  src: [
    { path: "../fonts/playfair-display-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../fonts/playfair-display-latin-700-italic.woff2", weight: "700", style: "italic" },
    { path: "../fonts/playfair-display-latin-900-normal.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-playfair",
  display: "swap",
});

const montserrat = localFont({
  src: [
    { path: "../fonts/montserrat-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/montserrat-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/montserrat-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/montserrat-latin-700-normal.woff2", weight: "700", style: "normal" },
    { path: "../fonts/montserrat-latin-800-normal.woff2", weight: "800", style: "normal" },
  ],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata = {
  title: "Alan Handy Memorial Golf Tournament 2026 — Team Signup",
  description:
    "Sign your team up for the Alan Handy Memorial Golf Tournament — Saturday, October 10th, 2026 at Moweaqua Golf Course. 4-man scramble, $300 per team, 9 AM flight, 50/50 raffle.",
  openGraph: {
    title: "Alan Handy Memorial Golf Tournament 2026",
    description:
      "Saturday, October 10th, 2026 · Moweaqua Golf Course · 4-Man Scramble · Sign your team up!",
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfair.variable} ${montserrat.variable}`}>
      <body>{children}</body>
    </html>
  );
}
