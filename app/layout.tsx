import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tiago Oliveira | Desenvolvedor Front-End Júnior",
  description:
    "Portfólio profissional de Tiago Oliveira, desenvolvedor Front-End Júnior especializado em React, Next.js, TailwindCSS e Vercel.",
  keywords: [
    "Tiago Oliveira",
    "Desenvolvedor Front-End",
    "Front-End Júnior",
    "React",
    "Next.js",
    "TailwindCSS",
    "Vercel",
    "Portfólio Desenvolvedor",
  ],
  authors: [
    {
      name: "Tiago Oliveira",
    },
  ],
  creator: "Tiago Oliveira",
  openGraph: {
    title: "Tiago Oliveira | Desenvolvedor Front-End Júnior",
    description:
      "Portfólio profissional com projetos reais desenvolvidos em React, Next.js, TailwindCSS e Vercel.",
    type: "website",
    locale: "pt_BR",
    siteName: "Tiago.dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tiago Oliveira | Desenvolvedor Front-End Júnior",
    description:
      "Portfólio profissional com projetos reais desenvolvidos em React, Next.js, TailwindCSS e Vercel.",
  },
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