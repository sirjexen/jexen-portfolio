import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Jexen — Software Developer & Builder",
  description: "Building innovative software solutions with precision and purpose. Transforming complex problems into elegant, scalable applications.",
  keywords: ["software developer", "full-stack developer", "web developer", "React", "Next.js", "TypeScript", "Jexen"],
  authors: [{ name: "Jexen" }],
  creator: "Jexen",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Jexen Portfolio",
    title: "Jexen — Software Developer & Builder",
    description: "Building innovative software solutions with precision and purpose.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Jexen — Software Developer & Builder",
    description: "Building innovative software solutions with precision and purpose.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body
        style={{
          fontFamily: `var(--font-inter), system-ui, sans-serif`,
        }}
        className="antialiased"
      >
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
