import type { Metadata } from "next";
import { Syne, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ali Asghar — Software Engineer",
  description:
    "Ali Asghar — Software Engineer. Builder of enterprise systems and SaaS products. .NET, Spring Boot, Node, cloud.",
  metadataBase: new URL("https://asghar.me"),
  openGraph: {
    title: "Ali Asghar — Software Engineer",
    description:
      "Builder of enterprise systems and SaaS products. .NET, Spring Boot, Node, cloud.",
    url: "https://asghar.me",
    type: "website",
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
      className={`${syne.variable} ${inter.variable} ${jetbrains.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
