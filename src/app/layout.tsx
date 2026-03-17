import type { Metadata } from "next";
import "@fontsource/public-sans/400.css";
import "@fontsource/public-sans/500.css";
import "@fontsource/public-sans/600.css";
import "@fontsource/public-sans/700.css";
import "material-symbols";
import "./globals.css";

export const metadata: Metadata = {
  title: "Migros Cidadania",
  description: "Sistema de gerenciamento de processos de cidadania.",
};

export const runtime = "edge";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="antialiased font-sans flex min-h-screen flex-col bg-background">
        {children}
      </body>
    </html>
  );
}
