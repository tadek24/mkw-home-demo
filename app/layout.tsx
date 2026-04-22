import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { generateLocalBusinessSchema } from "@/lib/seo";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: {
    template: "%s | M.K.W. HOME",
    default: "M.K.W. HOME - Wznoszenie Budynków, Elewacje, Mury Oporowe",
  },
  description: "Eksperci w budownictwie ciężkim. Specjalizujemy się we wznoszeniu budynków (domy jednorodzinne, budynki usługowe), elewacjach i ociepleniach oraz budowie murów oporowych.",
  keywords: ["wznoszenie budynków", "elewacje", "ocieplenia budynków", "mury oporowe", "budowa domów jednorodzinnych", "budynki usługowe", "Kraków"],
  openGraph: {
    title: "M.K.W. HOME - Profesjonalne Usługi Budowlane",
    description: "Eksperci we wznoszeniu budynków, elewacjach i budowie murów oporowych.",
    url: "https://mkwhome.pl",
    siteName: "M.K.W. HOME",
    locale: "pl_PL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schema = generateLocalBusinessSchema();

  return (
    <html lang="pl">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} min-h-screen flex flex-col font-sans antialiased text-foreground bg-background`}>
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
