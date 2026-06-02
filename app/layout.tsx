import type { Metadata } from "next";
import { Oswald, Crimson_Pro } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const crimson = Crimson_Pro({
  subsets: ["latin"],
  variable: "--font-crimson",
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "King Rooter & Plumbing — Denver's Most Trusted Master Plumber",
  description:
    "Jeff Lane and his team have earned 711 five-star reviews serving Denver since 2007. Master Plumber License #MP-00600245. Same-day emergency service. Call (303) 949-2593.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${oswald.variable} ${crimson.variable}`}>
      <body className="font-body antialiased">{children}</body>
    </html>
  );
}
