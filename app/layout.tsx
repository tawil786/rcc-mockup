import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rachel Carson Council | Environmental Nonprofit",
  description:
    "The Rachel Carson Council advances environmental health, sustainability, and justice through science, policy, and education.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${playfair.variable} font-sans antialiased text-charcoal bg-cream`}>
        {children}
      </body>
    </html>
  );
}
