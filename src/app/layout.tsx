import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import CommandPalette from "@/components/CommandPalette";
import PageTransition from "@/components/PageTransition";
import { profile } from "@/data/content";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} — ${profile.role}`,
    template: `%s | ${profile.name}`,
  },
  description: profile.metaDescription,
  authors: [{ name: profile.name }],
  creator: profile.name,
  keywords: [
    profile.name,
    "developer",
    "gamer",
    "full-stack developer",
    "frontend developer",
    "React developer",
    "Node.js developer",
    "TypeScript",
    "portfolio",
    "Nagpur",
    "India",
  ],
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description: profile.metaDescription,
    url: profile.siteUrl,
    siteName: profile.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.role}`,
    description: profile.metaDescription,
  },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

const themeScript = `
(function(){
  try {
    var t = localStorage.getItem('am-theme');
    if (t !== 'amber' && t !== 'green') t = 'mono';
    document.documentElement.setAttribute('data-theme', t);
    var g = localStorage.getItem('am-glitch');
    if (g !== 'off') document.documentElement.classList.add('glitch-on');
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrains.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-black overflow-x-clip font-sans antialiased">
        {children}
        <CustomCursor />
        <CommandPalette />
        <PageTransition />
      </body>
    </html>
  );
}
