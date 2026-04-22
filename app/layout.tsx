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
    default: "M.K.W. HOME - Profesjonalna Firma Budowlana",
  },
  description: "Eksperci w budowie domów i wykończeniach wnętrz. Świadczymy kompleksowe usługi remontowe z użyciem materiałów najwyższej jakości.",
  keywords: ["firma budowlana", "usługi remontowe", "budowa domów", "wykończenia wnętrz", "Kraków"],
  openGraph: {
    title: "M.K.W. HOME - Profesjonalna Firma Budowlana",
    description: "Eksperci w budowie domów i wykończeniach wnętrz.",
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
