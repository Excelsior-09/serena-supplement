import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CountryModal } from "@/components/CountryModal";
import { CookieBanner } from "@/components/CookieBanner";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SerenaVía — Cortisol Balance | Pago Contra Reembolso",
  description:
    "Cortisol Balance de SerenaVía (Toumi Trading): complemento alimenticio con magnesio glicinato, L-teanina y ashwagandha en 60 cápsulas. Pedido contra reembolso en España y Portugal.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#3D5B4C",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${cormorant.variable} ${jakarta.variable}`}
    >
      <body className="min-h-screen bg-[#F6F0E7] text-[#1F2A24] antialiased">
        <StoreProvider>
          <CountryModal />
          <Header />
          <main>{children}</main>
          <Footer />
          <CookieBanner />
        </StoreProvider>
      </body>
    </html>
  );
}
