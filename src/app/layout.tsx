
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title =
  "Ahmed Adnan Al Kasabreh | Software Engineering";

const description =
  "Explore my software engineering portfolio, academic projects and CV. Final-year Software Engineering student at Al Ain University, Abu Dhabi, UAE.";

export const metadata: Metadata = {
  metadataBase: new URL(
    "https://ahmed-kasabreh.vercel.app"
  ),
  title,
  description,
  applicationName: "Ahmed Kasabreh Portfolio",

  authors: [
    {
      name: "Ahmed Adnan Al Kasabreh",
      url: "https://ahmed-kasabreh.vercel.app",
    },
  ],

  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Ahmed Kasabreh Portfolio",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
  },

  robots: {
    index: true,
    follow: true,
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
      className={`${geistSans.variable} ${geistMono.variable} min-h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
