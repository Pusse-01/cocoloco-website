import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Coco Loco — Geelong's 1st Hopper Bar",
  description:
    "Fresh Sri Lankan hoppers, toasties and wellness blends in Geelong.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        {/* Google Fonts — loaded via standard link tags as a fallback-friendly approach */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@400;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
