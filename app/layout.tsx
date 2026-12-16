import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rulli Yusran | Senior IT Professional & Solution Architect",
  description:
    "Portfolio of Rulli Yusran — AI, intelligent automation, enterprise architecture, telecommunications transformation, and IT governance.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Rulli Yusran | Intelligent Enterprise",
    description:
      "Architecting intelligent enterprises. Automating processes. Governing technology.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
