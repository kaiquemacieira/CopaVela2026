import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Copa Vela Experience 2026",
  description:
    "Paulo Afonso em movimento. A experiência digital da Copa Vela 2026.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
      </body>
    </html>
  );
}