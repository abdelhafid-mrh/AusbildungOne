import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import { Header } from "@/components/Header";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "AusbildungOne — Deine Ausbildung in Deutschland",
  description:
    "Kuratierte Ausbildungsstellen in Deutschland für marokkanische Bewerber — visa-freundlich, wenige Konkurrenten, direkt beim Unternehmen bewerben.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="de"
      className={`${playfairDisplay.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-brand-cream font-sans text-brand-black">
        <Header />
        {children}
      </body>
    </html>
  );
}
