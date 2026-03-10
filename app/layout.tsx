import type { Metadata } from "next";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/components/theme-provider";
import { TypographyProvider } from "@/context/typography-context";
import "./globals.css";
import Footer from "@/components/footer";

import {
  Libre_Caslon_Display,
  Outfit,
  IBM_Plex_Mono,
  Instrument_Serif,
  Instrument_Sans,
  Bricolage_Grotesque,
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  Source_Code_Pro,
  Poppins,
  JetBrains_Mono,
  Inter,
  Fira_Code,
  Space_Grotesk,
} from "next/font/google";
import localFont from "next/font/local";
import { GeistMono } from "geist/font/mono";

// OBSIDIAN COMMAND fonts
const libreCaslon = Libre_Caslon_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-libre-caslon",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

// NEON AXIOM fonts
const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

// PHOSPHOR GRID fonts
const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

// SILK PROTOCOL fonts
const cormorantGaramond = Cormorant_Garamond({
  weight: ["300", "400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const sourceCodePro = Source_Code_Pro({
  weight: ["300", "400", "500"],
  subsets: ["latin"],
  variable: "--font-source-code",
  display: "swap",
});

// AURORA SOFT fonts
const poppins = Poppins({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

// CARBON EDGE fonts
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const firaCode = Fira_Code({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-fira-code",
  display: "swap",
});

// PRISM fonts
const spaceGrotesk = Space_Grotesk({
  weight: "700",
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

// MERIDIAN fonts
const satoshi = localFont({
  src: [
    { path: "../public/fonts/Satoshi-Regular.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/Satoshi-Black.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-satoshi",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Voice UI Agent Platform",
  description: "A premium voice UI agent platform with intelligent scheduling.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`
          ${libreCaslon.variable}
          ${outfit.variable}
          ${ibmPlexMono.variable}
          ${instrumentSerif.variable}
          ${instrumentSans.variable}
          ${bricolageGrotesque.variable}
          ${cormorantGaramond.variable}
          ${plusJakartaSans.variable}
          ${sourceCodePro.variable}
          ${poppins.variable}
          ${jetbrainsMono.variable}
          ${inter.variable}
          ${firaCode.variable}
          ${spaceGrotesk.variable}
          ${satoshi.variable}
          ${GeistMono.variable}
          style-obsidian
        `}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <TypographyProvider>
            {children}
            <Toaster />
            <Footer />
          </TypographyProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
