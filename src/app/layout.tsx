import type { Metadata } from "next";
import { DM_Sans, Libre_Baskerville, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-dm-sans",
  display: "swap",
});

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-libre-baskerville",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "OpenAvatar — AI Agents That Learn, Evolve & Remember",
  description:
    "Provision specialized AI agents that learn from your behavior, evolve through gamified progression, and present as embodied 3D avatars. Bring your own LLM.",
  keywords: [
    "AI agent platform",
    "embodied AI",
    "BYOLLM",
    "gamified AI",
    "memory AI",
    "EXOCORTEX",
    "AI avatar",
    "agentic infrastructure",
  ],
  openGraph: {
    title: "OpenAvatar — AI Agents That Learn & Evolve",
    description: "Your AI agents learn from you, remember everything, and level up over time.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.variable} ${libreBaskerville.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
