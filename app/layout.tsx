import type { Metadata } from "next";
import { Jost, Besley } from "next/font/google";
import "./globals.css";

const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jost",
  display: "swap",
});

const besley = Besley({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-besley",
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "GSK FOODS – Taste of Guntur | Buy Authentic Veg & Non-Veg Pickles, Sweets & Karam Podis",
  description:
    "GSK FOODS (Guntur) – Taste of Tradition, Quality & Trust. Shop authentic Andhra Veg Pickles, Non-Veg Pickles, Traditional Sweets & Karam Podis. Open 24/7. Call 9948243318.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jost.variable} ${besley.variable}`} suppressHydrationWarning>
      <body className="antialiased bg-[#F9F4EF] text-[#545252]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
