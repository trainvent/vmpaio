import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://vmpaio.com"),
  title: "VMP AIO | Protein Powder",
  description: "Minimal, everyday protein powder from VMP AIO.",
  openGraph: {
    title: "VMP AIO",
    description: "Minimal, everyday protein powder.",
    url: "https://vmpaio.com",
    siteName: "VMP AIO",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
