import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import Script from 'next/script'
import { SITE_URL } from '@/lib/site'
import './globals.css'

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': `${SITE_URL}/#business`,
  name: "Godfather's Bail Bonds",
  description:
    'Fast, professional bail bond services in Houston and Harris County. Open 24/7/365. Licensed bail bondsman — License #74603.',
  url: SITE_URL,
  telephone: '+17132243600',
  image: `${SITE_URL}/images/logo.png`,
  logo: `${SITE_URL}/images/logo.png`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: '1112 Wood St',
    addressLocality: 'Houston',
    addressRegion: 'TX',
    postalCode: '77002',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 29.7604,
    longitude: -95.3698,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '00:00',
      closes: '23:59',
    },
  ],
  priceRange: '$$',
  currenciesAccepted: 'USD',
  paymentAccepted: 'Cash, Credit Card, Check',
  areaServed: [
    { '@type': 'City', name: 'Houston' },
    { '@type': 'AdministrativeArea', name: 'Harris County' },
    { '@type': 'AdministrativeArea', name: 'Montgomery County' },
  ],
  sameAs: [
    'https://www.facebook.com/GodfathersBail/',
    'https://www.linkedin.com/company/godfather-bail-bonds/about/',
  ],
  founder: {
    '@type': 'Person',
    name: 'Steve Sondag',
  },
  foundingDate: '1995',
}

const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || 'G-5K2DC15V7H'

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] })
const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Godfather's Bail Bonds | Houston, TX | 713-224-3600",
    // Pages whose title already contains the site name must use { absolute: '...' } to prevent duplication.
    template: "%s | Godfather's Bail Bonds",
  },
  description:
    'Fast, professional bail bond services in Houston and Harris County. Open 24/7/365. Call 713-224-3600 anytime. Licensed bail bondsman — License #74603.',
  robots: { index: true, follow: true },
  icons: {
    icon: '/images/logo.png',
    apple: '/images/logo.png',
  },
  verification: {
    google: 'tBIqVGquRJ3HBMowEjIewEPdjqUqJxWowsjNTWQBkVg',
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Godfather's Bail Bonds | Houston, TX | 713-224-3600",
    description:
      "Fast, professional bail bond services in Houston and Harris County. Open 24/7/365. Call 713-224-3600 anytime. Licensed bail bondsman — License #74603.",
    url: '/',
    siteName: "Godfather's Bail Bonds",
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: "Godfather's Bail Bonds | Houston, TX | 713-224-3600",
    description:
      "Fast, professional bail bond services in Houston and Harris County. Open 24/7/365. Call 713-224-3600 anytime. Licensed bail bondsman — License #74603.",
  },
}

export const viewport: Viewport = {
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${GA4_ID}');
          `}
        </Script>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </body>
    </html>
  )
}
