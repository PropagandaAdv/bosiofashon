import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  display: "swap",
  preload: true,
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Bosio Fashion | Moda uomo e donna dal 1967, 4 store tra Bergamo e Brescia",
  description:
    "Dal 1967 la moda che ti somiglia. Brand selezionati per donna e uomo in 4 store a Sovere, Rogno, Concesio e Bagnolo Mella. Iscriviti a b.love.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "Bosio Fashion",
    description: "Dal 1967, la moda che ti somiglia.",
    locale: "it_IT",
    type: "website",
    images: ["/og.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#E2001A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={inter.variable}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-3 focus:text-white"
        >
          Vai al contenuto
        </a>
        {children}
      </body>
    </html>
  );
}
