import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { MotionConfig } from "framer-motion";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "Jeel Viradiya | Full Stack Developer",
  description:
    "Jeel Viradiya is a Computer Science Engineering student and aspiring Full Stack Developer interested in building thoughtful web experiences.",
  keywords: [
    "Jeel Viradiya",
    "Full Stack Developer",
    "Software Engineer",
    "React",
    "Node.js",
    "Web Development",
  ],
  authors: [{ name: "Jeel Viradiya" }],
  openGraph: {
    title: "Jeel Viradiya | Full Stack Developer",
    description: "A Computer Science Engineering student exploring full-stack development and thoughtful web experiences.",
    type: "website",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} bg-background`}
    >
      <body className="font-sans antialiased">
        <MotionConfig reducedMotion="user">
          {children}
          {process.env.NODE_ENV === "production" && <Analytics />}
        </MotionConfig>
      </body>
    </html>
  );
}
