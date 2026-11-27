import type { Metadata } from "next";
import localFont from "next/font/local";
import { Nunito } from "next/font/google";
import "./globals.css";

const cleanow = localFont({
  src: "./fonts/cleanow.ttf",
  variable: "--font-cleanow",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Alcove — Interior Design in Interactive 3D & AR for iPad",
    template: "%s — Alcove Interior Design",
  },
  description:
    "Alcove is an app that guides users through redesigning their own rooms in interactive 3D and AR, helping them rearrange furniture, experiment with lighting, and preview their space before moving a single piece.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cleanow.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
