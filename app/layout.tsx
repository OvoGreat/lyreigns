import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/components/CartProvider";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-cormorant",
});
const sans = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "LyReigns | Crown Yourself",
  description:
"Luxury hair, clothing, bags and trousers. LyReigns, crown yourself.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
<html lang="en">
<body className={`${serif.variable} ${sans.variable} font-sans antialiased`}>
<CartProvider>
<Header />
<main className="min-h-screen">{children}</main>
<Footer />
</CartProvider>
</body>
</html>
  );
}
