import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Image from "next/image";
import "./globals.css";
import { Footer } from "@/components/ui/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Almera shortnerer",
  description: "Acorta tus enlaces de forma rápida y sencilla. Genera URLs cortas para compartir en redes sociales, correos electrónicos y más.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <div className="flex flex-col min-h-screen">
          <main className="flex-grow flex flex-col items-center pt-12">
            <div className="mb-8">
              <Image
                src="/almeraeslogo.png"
                alt="Almera Logo"
                width={200}
                height={80}
                priority
                className="h-auto w-auto border-2 border-black rounded-md"
              />
            </div>
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
