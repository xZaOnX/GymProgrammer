import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gym Program Oluşturucu",
  description: "Manuel ve otomatik haftalık gym programı oluşturucu."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
