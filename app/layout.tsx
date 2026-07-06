import type { Metadata } from "next";
import { Sora, Work_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-sora",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-work-sans",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-plex-mono",
});

export const metadata: Metadata = {
  title: "Tayari Rides Limited — Own a Boda Today",
  description:
    "Tayari Rides Limited helps hardworking riders own motorcycles through flexible financing solutions across Uganda.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${sora.variable} ${workSans.variable} ${plexMono.variable} font-body`}
      >
        {children}
      </body>
    </html>
  );
}
