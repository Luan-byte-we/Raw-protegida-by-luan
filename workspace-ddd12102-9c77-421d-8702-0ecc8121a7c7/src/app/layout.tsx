import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pastefy | Protected Script Sharing",
  description: "Secure script sharing for Roblox executors. Your scripts are protected and only accessible by authorized executors.",
  keywords: ["pastefy", "roblox", "executor", "script", "protected", "secure"],
  authors: [{ name: "Pastefy" }],
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Pastefy | Protected Script Sharing",
    description: "Secure script sharing for Roblox executors",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${jetbrainsMono.variable} antialiased bg-background text-foreground min-h-screen flex flex-col font-sans`}>
        <div className="noise-overlay" aria-hidden="true" />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
