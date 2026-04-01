import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Roast My Landing Page — Brutally Honest Copy Feedback",
  description:
    "Paste your headline, subheadline, and CTA. Get a savage, funny, and actually useful AI roast of your landing page copy in seconds.",
  keywords: ["landing page", "copywriting", "roast", "startup", "conversion"],
  openGraph: {
    title: "Roast My Landing Page 🔥",
    description: "Brutally honest AI feedback on your landing page copy. Free, fast, and slightly savage.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Roast My Landing Page 🔥",
    description: "Brutally honest AI feedback on your landing page copy. Free, fast, and slightly savage.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
