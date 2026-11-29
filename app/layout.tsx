import type { Metadata } from "next";
import { Barlow, IBM_Plex_Sans, JetBrains_Mono, Pixelify_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const plex = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const pixel = Pixelify_Sans({
  variable: "--font-pixel",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const display = Barlow({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600"],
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
        className={`${plex.variable} ${jetbrains.variable} ${pixel.variable} ${display.variable} font-sans antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
