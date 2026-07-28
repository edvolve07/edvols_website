import type { Metadata } from "next"
import "./globals.css"

const siteUrl = process.env.NEXT_PUBLIC_URL || "https://edvols.com"

export const metadata: Metadata = {
  title: {
    default: "EDVOLS — Your Complete AI Placement Operating System",
    template: "%s | EDVOLS",
  },
  description: "Prepare for placements with AI Mock Interviews, Programming, Aptitude, Communication Practice, Resume Builder, ATS Analysis, and Placement Analytics. Trusted by 200+ institutions.",
  keywords: [
    "AI interview", "placement preparation", "mock interview", "career readiness",
    "aptitude test", "coding assessment", "resume builder", "ATS resume",
    "placement platform", "AI placement", "engineering placement", "campus recruitment",
    "interview simulator", "coding practice", "communication skills",
  ],
  authors: [{ name: "EDVOLS" }],
  creator: "EDVOLS",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "EDVOLS",
    title: "EDVOLS — Your Complete AI Placement Operating System",
    description: "Prepare for placements with AI Mock Interviews, Programming, Aptitude, Communication, Resume Builder, ATS Analysis, and Placement Analytics.",
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "EDVOLS — AI Placement Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "EDVOLS — Your Complete AI Placement Operating System",
    description: "AI-powered placement preparation platform. Mock Interviews, Coding, Aptitude, Communication, Resume Builder.",
    images: [`${siteUrl}/og-image.png`],
  },
  icons: {
    icon: [
      { url: "/images/logo.png", type: "image/png" },
    ],
    apple: "/images/logo.png",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "EDVOLS",
              applicationCategory: "EducationalApplication",
              operatingSystem: "Web",
              description: "AI-powered career readiness and placement platform helping students prepare for campus placements through intelligent mock interviews, assessments, and personalized guidance.",
              url: siteUrl,
              offers: {
                "@type": "AggregateOffer",
                lowPrice: "199",
                highPrice: "1199",
                priceCurrency: "INR",
                offerCount: "3",
              },
              aggregateRating: {
                "@type": "AggregateRating",
                ratingValue: "4.8",
                ratingCount: "2500",
              },
              featureList: [
                "AI Mock Interviews",
                "Coding Assessment",
                "Aptitude Tests",
                "Communication Evaluation",
                "Resume Builder",
                "ATS Resume Analysis",
                "Placement Analytics",
                "Placement Certificates",
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "EDVOLS",
              url: siteUrl,
              potentialAction: {
                "@type": "SearchAction",
                target: `${siteUrl}/search?q={search_term_string}`,
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "EDVOLS",
              url: siteUrl,
              logo: `${siteUrl}/images/logo.png`,
              sameAs: [
                "https://linkedin.com/company/edvols",
                "https://twitter.com/edvols",
                "https://youtube.com/@edvols",
              ],
              contactPoint: {
                "@type": "ContactPoint",
                telephone: "+91-9019382425",
                contactType: "customer service",
                email: "info@edvols.in",
              },
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col pt-16 md:pt-[72px]">{children}</body>
    </html>
  )
}
