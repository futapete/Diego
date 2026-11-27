import type { Metadata } from "next";
import { Geist, Geist_Mono, Pixelify_Sans } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const pixel = Pixelify_Sans({
  variable: "--font-pixel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Diego Leo Yodico",
  description: "Software Developer and Technical Consultant focused on ecommerce platforms, admin tools, desktop systems, and network infrastructure.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var stored=localStorage.getItem("theme");var media=window.matchMedia("(prefers-color-scheme: dark)");var dark=stored?stored==="dark":media.matches;document.documentElement.classList.toggle("dark", dark);if(!stored){media.addEventListener("change",function(){if(!localStorage.getItem("theme"))document.documentElement.classList.toggle("dark", media.matches);});}}catch(e){}})();document.addEventListener("contextmenu",function(e){var t=e.target;if(t&&t.tagName==="IMG")e.preventDefault();});document.addEventListener("dragstart",function(e){var t=e.target;if(t&&t.tagName==="IMG")e.preventDefault();});`,
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${pixel.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
