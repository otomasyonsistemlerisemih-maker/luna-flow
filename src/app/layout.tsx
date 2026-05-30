import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import { CartProvider } from "@/context/CartContext";
import CartDrawer from "@/components/layout/CartDrawer";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lunaflow.com"),
  title: {
    default: "LUNA FLOW | Modern Women's Streetwear & Conscious Fashion",
    template: "%s | LUNA FLOW"
  },
  description: "Consciously crafted silhouettes, heavyweight organic cottons, and architectural streetwear for the modern individual. Made to order to reduce waste.",
  openGraph: {
    title: "LUNA FLOW | Modern Women's Streetwear & Conscious Fashion",
    description: "Consciously crafted silhouettes, heavyweight organic cottons, and architectural streetwear for the modern individual.",
    url: "https://lunaflow.com",
    siteName: "LUNA FLOW",
    images: [
      {
        url: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200&auto=format&fit=crop&q=80",
        width: 1200,
        height: 630,
        alt: "LUNA FLOW Modern Streetwear Editorial"
      }
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LUNA FLOW | Modern Women's Streetwear & Conscious Fashion",
    description: "Consciously crafted silhouettes, heavyweight organic cottons, and architectural streetwear for the modern individual.",
    images: ["https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200&auto=format&fit=crop&q=80"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <CartProvider>
          <Header />
          <main className="flex-grow">{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
