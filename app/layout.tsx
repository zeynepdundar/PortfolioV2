// app/layout.tsx
import "./globals.css";
import localFont from "next/font/local";
import { Instrument_Serif } from "next/font/google";
import Providers from "@/components/Providers";
import { Analytics } from "@vercel/analytics/next";


export const metadata = {
  // Resolves relative Open Graph image paths (e.g. a project's ogImage) to full URLs.
  metadataBase: new URL("https://zeynepdundar.me"),
  title: "Zeynep Dündar",
  description: "Software developer portfolio",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.svg",
  },
};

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
    {
      path: "./fonts/satoshi/Satoshi-Bold.woff2",
      weight: "700",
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
