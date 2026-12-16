// app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import localFont from "next/font/local";
import { Instrument_Serif } from "next/font/google";
import Providers from "@/components/Providers";
import { Analytics } from "@vercel/analytics/next";


export const metadata: Metadata = {
  // Resolves relative paths (canonical addresses, Open Graph images) to full URLs.
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} · ${SITE.role}`,
    template: `%s · ${SITE.name}`,
  },
  description: "Software engineer building web and mobile products, from enterprise systems to independently shipped apps. Open to frontend and full-stack roles.",
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

// Two weights only: 400 for text, 500 for emphasis (see the type rule in globals.css).
const satoshi = localFont({
  src: [
    {
      path: "./fonts/satoshi/Satoshi-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/satoshi/Satoshi-Medium.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-satoshi",
});

// The site's one serif (see the type rule in globals.css).
const instrumentSerif = Instrument_Serif({
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
});


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (

    <html
      lang="en"
      className={`${satoshi.variable} ${instrumentSerif.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased">
        <Providers>
          {children}
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}
