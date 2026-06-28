import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { MetaPixel } from "@/components/meta-pixel";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Career Crack AI — Land More Interviews. Crack Them With AI.",
  description:
    "Career Crack AI transforms your outdated resume into a recruiter-ready, ATS-friendly resume and prepares you for interviews with AI mock interviews and personalized voice feedback. Join the waitlist for early access and 100 FREE credits.",
  keywords: [
    "AI resume builder",
    "ATS resume",
    "mock interview AI",
    "interview prep",
    "career coach",
    "Career Crack AI",
    "voice feedback interview",
  ],
  authors: [{ name: "Career Crack AI" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Career Crack AI — Land More Interviews. Crack Them With AI.",
    description:
      "AI-powered resume builder & mock interview platform. Join the waitlist for early access + 100 FREE credits.",
    siteName: "Career Crack AI",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Career Crack AI — Land More Interviews. Crack Them With AI.",
    description:
      "AI-powered resume builder & mock interview platform. Join the waitlist for early access + 100 FREE credits.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <MetaPixel />
      </head>
      <body
        className={`${inter.variable} ${jakarta.variable} font-sans antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
