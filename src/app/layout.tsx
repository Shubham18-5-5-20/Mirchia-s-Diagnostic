import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import clsx from "clsx";
import { TierProvider } from "@/components/providers/TierProvider";
import { CursorProvider } from "@/components/providers/CursorProvider";
import Cursor from "@/components/ui/Cursor";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mirchia's Diagnostic | Science in Motion",
  description: "Experimental diagnostic centre blending art, medicine, and technology. Experience the future of radiology.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={clsx(
          spaceGrotesk.variable,
          inter.variable,
          "antialiased min-h-screen bg-bg-primary text-text-primary selection:bg-accent-teal selection:text-bg-primary overflow-x-hidden"
        )}
      >
        <TierProvider>
          <CursorProvider>
            <Cursor />
            {children}
          </CursorProvider>
        </TierProvider>
      </body>
    </html>
  );
}
