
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

const siteUrl = "https://anamulislam.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Anamul Islam | Software Engineering Student & Youth Leader",
    template: "%s | Anamul Islam",
  },

  description:
    "Explore the official portfolio of Anamul Islam, a Software Engineering student, youth leader, international volunteer, and community-driven innovator based in Kuala Lumpur, Malaysia.",

  keywords: [
    "Anamul Islam",
    "Anamul Islam Portfolio",
    "Anamul Islam Malaysia",
    "Anamul Islam Official Website",
    "Software Engineering Student",
    "Youth Leader",
    "International Volunteer",
    "Bangladeshi Student in Malaysia",
    "Web Developer",
    "Kuala Lumpur",
  ],

  authors: [{ name: "Anamul Islam", url: siteUrl }],
  creator: "Anamul Islam",
  publisher: "Anamul Islam",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Anamul Islam",
    title: "Anamul Islam | Official Personal Portfolio",
    description:
      "Discover Anamul Islam's journey in software engineering, youth leadership, international volunteering, and community innovation.",
    images: [
      {
        url: "/images/anamul-profile.png",
        width: 1200,
        height: 630,
        alt: "Anamul Islam - Official Personal Portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Anamul Islam | Official Personal Portfolio",
    description:
      "Software Engineering Student, Youth Leader, and International Volunteer.",
    images: ["/images/anamul-profile.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  category: "technology",
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Anamul Islam",
      url: siteUrl,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": `${siteUrl}/`,
      },
      image: `${siteUrl}/images/anamul-profile.png`,
      jobTitle: "Software Engineering Student",
      description:
        "Software Engineering student, youth leader, and international volunteer based in Kuala Lumpur, Malaysia.",
      sameAs: [
        "https://github.com/anamulislam202409010064",
        "https://www.linkedin.com/in/islam-anamul/",
        "https://www.facebook.com/profile.php?id=61594879792957",
      ],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kuala Lumpur",
        addressCountry: "MY",
      },
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "Anamul Islam",
      url: siteUrl,
      inLanguage: "en",
      publisher: {
        "@id": `${siteUrl}/#person`,
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      </head>

      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
