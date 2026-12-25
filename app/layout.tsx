import type { Metadata } from "next";
import localFont from "next/font/local";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const lovelace = localFont({
  src: [
    {
      path: "../fonts/Lovelace-Regular-TRIAL.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/Lovelace-Italic-TRIAL.ttf",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-lovelace",
});

export const metadata: Metadata = {
  title: "studioMASOA",
  description: "Boutique marketing agency concept",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${lovelace.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
