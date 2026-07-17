import type { Metadata } from "next";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "CHI Studio | Architecture Consulting & Drawings",
  description:
    "A small collaborative studio providing architecture consulting, drawings, and clear visual deliverables.",
  openGraph: {
    title: "CHI Studio | Clear Ideas. Precise Drawings.",
    description:
      "Architecture consulting, drawings, and clear visual deliverables from a small collaborative studio.",
    type: "website",
    images: [`${basePath}/og.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "CHI Studio | Clear Ideas. Precise Drawings.",
    description:
      "Architecture consulting, drawings, and clear visual deliverables from a small collaborative studio.",
    images: [`${basePath}/og.png`],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
