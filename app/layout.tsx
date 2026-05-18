import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dumbphones India | Smart Dumb Phones with WhatsApp, UPI, Maps and COD",
  description:
    "Buy original smart dumb phones in India with WhatsApp, UPI, Google Maps, Play Store, no-camera options, COD and live video demo support.",
  keywords: [
    "best dumb phones in India",
    "smart dumbphone with WhatsApp",
    "keypad Android phone with UPI",
    "no camera phone for office",
    "Qin F22 Pro India",
    "digital detox phone India",
    "compact Android phone India",
    "dumbphone with Google Maps"
  ],
  metadataBase: new URL("https://dumbphones.co.in"),
  alternates: {
    canonical: "/"
  },
  openGraph: {
    title: "Dumbphones India | Smart Dumb Phones for WhatsApp, UPI and Maps",
    description:
      "Premium smart dumb phones for digital minimalists, students, parents, office no-camera use and compact Android buyers.",
    url: "https://dumbphones.co.in",
    siteName: "Dumbphones India",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Dumbphones India | Smart Dumb Phones for India",
    description:
      "Original smart dumb phones with WhatsApp, UPI, Maps, COD and live video demo support."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN">
      <body>{children}</body>
    </html>
  );
}
