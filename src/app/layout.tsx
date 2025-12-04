import type { Metadata } from "next";
import { cormorant, dmSans } from "@/lib/fonts";
import { Header, Footer } from "@/components/layout";
import "./globals.css";

export const metadata: Metadata = {
  title: "Verda Organic | The Soil Remembers",
  description:
    "Premium organic foods sourced from the earth's finest farms. Discover the taste of purity with Verda Organic.",
  keywords: ["organic food", "natural", "sustainable", "farm to table"],
  openGraph: {
    title: "Verda Organic | The Soil Remembers",
    description:
      "Premium organic foods sourced from the earth's finest farms.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${dmSans.variable} antialiased`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
