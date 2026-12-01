
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = "https://anamul-portfolio-six.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Anamul Islam | Software Engineering Student & Youth Leader",
    template: "%s | Anamul Islam",
  },

  description:
    "Explore the portfolio of Anamul Islam, a Bangladeshi Software Engineering student, youth leader, international volunteer, and community-driven innovator based in Kuala Lumpur, Malaysia.",

  keywords: [
    "Anamul Islam",
    "Anamul Islam Portfolio",
    "Software Engineering Student",
    "Youth Leader",
    "International Volunteer",
    "Bangladeshi Student in Malaysia",
    "Web Developer",
    "Community-driven Innovator",
    "Kuala Lumpur",
  ],

  authors: [{ name: "Anamul Islam" }],
  creator: "Anamul Islam",
  publisher: "Anamul Islam",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Anamul Islam Portfolio",
    title: "Anamul Islam | Software Engineering Student & Youth Leader",
    description:
      "Discover Anamul Islam's journey in software engineering, youth leadership, international volunteering, and community innovation.",
    images: [
      {
        url: "/images/anamul-profile.png",
        width: 1200,
        height: 630,
        alt: "Anamul Islam - Personal Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Anamul Islam | Personal Portfolio",
    description:
      "Software Engineering Student, Youth Leader, and Community-driven Innovator.",
    images: ["/images/anamul-profile.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  category: "technology",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
