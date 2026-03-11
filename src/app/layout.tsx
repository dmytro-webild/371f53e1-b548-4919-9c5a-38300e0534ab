import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";

const halant = Halant({
  variable: "--font-halant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Non-Emergency Medical Transportation | Safe & Reliable NEMT Services",
  description: "Professional non-emergency medical transportation for hospital visits, dialysis, and senior care. Wheelchair accessible, trained drivers, 24/7 service. Book your ride today.",
  keywords: "non-emergency medical transportation, NEMT, wheelchair transport, dialysis transportation, senior care, medical ride service, healthcare transport",
  metadataBase: new URL("https://nemttransportation.com"),
  alternates: {
    canonical: "https://nemttransportation.com",
  },
  openGraph: {
    title: "Safe & Reliable Medical Transportation | NEMT Transportation",
    description: "Professional non-emergency medical transportation with wheelchair accessibility and compassionate care.",
    url: "https://nemttransportation.com",
    siteName: "NEMT Transportation",
    type: "website",
    images: [
      {
        url: "http://img.b2bpic.net/free-photo/thoughtful-woman-wheelchair_1098-13324.jpg",
        alt: "Professional NEMT medical transportation van",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Safe Medical Transportation | NEMT Services",
    description: "Book reliable, professional medical transportation with wheelchair accessibility.",
    images: ["http://img.b2bpic.net/free-photo/thoughtful-woman-wheelchair_1098-13324.jpg"],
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
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body
          className={`${halant.variable} ${inter.variable} ${dmSans.variable} antialiased`}
        >
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
          }}
        />
        </body>
      </ServiceWrapper>
    </html>
  );
}