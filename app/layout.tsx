import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tiago Oliveira | Desenvolvedor Front-End",
  description:
    "Portfólio profissional de Tiago Oliveira, desenvolvedor Front-End Júnior.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}