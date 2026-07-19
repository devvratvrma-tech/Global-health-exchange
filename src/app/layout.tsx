import type { Metadata } from "next";
import Navigation from "@/components/Navigation";
import "./globals.css";

export const metadata: Metadata = {
  title: "Global Health Exchange",
  description: "Portfolio-grade data analytics platform for global public health and environmental data.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        <main className="container animate-fade-in delay-100">
          {children}
        </main>
      </body>
    </html>
  );
}
