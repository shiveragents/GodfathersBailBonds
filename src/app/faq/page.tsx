import type { Metadata } from 'next'
import { ServicePageLayout } from '@/components/ServicePageLayout'

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'Are bail bonds available on weekends and holidays in Houston?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Bail bonds are available 24/7, including nights, weekends, and holidays. Arrests can happen at any time, and licensed bail bond agents in Houston are available around the clock to help secure a release as quickly as possible.',
      },
    },
    {
      '@type': 'Question',
      name: 'What is the purpose of a court bond?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A court bond guarantees that a defendant will appear at all required court hearings. It acts as a financial assurance to the court that the individual will comply with legal obligations. If the defendant fails to appear, the bond may be forfeited.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can someone get a bail bond for a probation violation in Texas?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'In many cases, yes. If bail is granted by the court for a probation violation, a bail bond company can assist with posting the bond. However, approval depends on the specific charges, history, and court decision.',
      },
    },
    {
      '@type': 'Question',
      name: 'What types of bonds are available in Houston?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Common bond types include Surety Bonds (through a bail bond company), Cash Bonds (paid in full to the court), and Personal Recognizance (PR) Bonds. Each type depends on the nature of the charges and court approval.',
      },
    },
    {
      '@type': 'Question',
      name: 'How quickly can someone be released from Harris County Jail?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Release times typically range from 2 to 4 hours after bond approval and processing. Delays may occur during weekends, holidays, or high inmate volume periods.',
      },
    },
    {
      '@type': 'Question',
      name: 'What information do I need to start the bail bond process?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "To begin the bail bond process, you should have the defendant's full legal name, date of birth, jail location, booking number (if available), and charges (if known). Providing accurate details helps speed up the process.",
      },
    },
    {
      '@type': 'Question',
      name: 'What happens if the defendant misses a court date?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Failure to appear can result in a warrant being issued and the bond being forfeited. Contact your bail bond agent immediately if this happens so corrective steps can be taken.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you offer payment plans for bail bonds in Houston?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Many bail bond agencies offer flexible payment plans depending on the bail amount and individual circumstances. Contact us to discuss available options.',
      },
    },
    {
      '@type': 'Question',
      name: 'Why choose a local Houston bail bond company?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A local company understands Harris County jail procedures, court systems, and processing timelines. This local experience often results in faster service and smoother communication.',
      },
    },
    {
      '@type': 'Question',
      name: 'Who can put up collateral?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: "The defendant or a friend or family member may offer collateral. If the defendant skips or doesn't show up for trial, any collateral will be forfeited — so it is your responsibility to make sure the defendant makes their appearances.",
      },
    },
  ],
}

export const metadata: Metadata = {
  title: 'Bail Bond FAQ | Answers for Houston & Harris County',
  description:
    'Answers to the most common bail bond questions in Houston and Harris County. How does bail work? How long does release take? What does it cost? We explain it all.',
  alternates: { canonical: '/faq/' },
  openGraph: { url: '/faq/' },
}

const faqContent = `
<p>We don't mess around when it comes to getting your loved one home safe from jail. That is why we are dedicated to keeping our office open 24 hours a day, 7 days a week, and 365 days out of the year. In fact, our office hasn't closed in 30 years! We're open on weekends and holidays to better serve you in your time of need.</p>

<h3>Are bail bonds available on weekends and holidays in Houston?</h3>
<p>Yes. Bail bonds are available 24/7, including nights, weekends, and holidays. Arrests can happen at any time, and licensed bail bond agents in Houston are available around the clock to help secure a release as quickly as possible.</p>

<h3>What is the purpose of a court bond?</h3>
<p>A court bond guarantees that a defendant will appear at all required court hearings. It acts as a financial assurance to the court that the individual will comply with legal obligations. If the defendant fails to appear, the bond may be forfeited.</p>

<h3>Can someone get a bail bond for a probation violation in Texas?</h3>
<p>In many cases, yes. If bail is granted by the court for a probation violation, a bail bond company can assist with posting the bond. However, approval depends on the specific charges, history, and court decision.</p>

<h3>What types of bonds are available in Houston?</h3>
<p>Common bond types include:</p>
<ul>
<li><a href="/types-of-bonds/" class="text-[#C9A84C] hover:underline">Surety Bonds</a> (through a bail bond company)</li>
<li>Cash Bonds (paid in full to the court)</li>
<li>Personal Recognizance (PR) Bonds</li>
</ul>
<p>Each type depends on the nature of the charges and court approval. Learn more about each option on our <a href="/types-of-bonds/" class="text-[#C9A84C] hover:underline">types of bail bonds</a> page.</p>

<h3>What are license and permit bonds?</h3>
<p>License and permit bonds are different from bail bonds. These are business-related surety bonds required by the state or city to ensure compliance with laws and regulations. They are not used for jail release purposes.</p>

<h3>How quickly can someone be released from Harris County Jail?</h3>
<p>Release times typically range from 2 to 4 hours after bond approval and processing. Delays may occur during weekends, holidays, or high inmate volume periods. For local jail procedures and expertise, see our <a href="/harris-county-bail-bonds/" class="text-[#C9A84C] hover:underline">Harris County bail bonds</a> page.</p>

<h3>What information do I need to start the bail bond process?</h3>
<p>To begin the <a href="/the-bail-bonds-process/" class="text-[#C9A84C] hover:underline">bail bond process</a>, you should have:</p>
<ul>
<li>Defendant's full legal name</li>
<li>Date of birth</li>
<li>Jail location</li>
<li>Booking number (if available)</li>
<li>Charges (if known)</li>
</ul>
<p>Providing accurate details helps speed up the process.</p>

<h3>What happens if the defendant misses a court date?</h3>
<p>Failure to appear can result in a warrant being issued and the bond being forfeited. Contact your bail bond agent immediately if this happens so corrective steps can be taken.</p>

<h3>Do you offer payment plans for bail bonds in Houston?</h3>
<p>Yes. Many bail bond agencies offer flexible payment plans depending on the bail amount and individual circumstances. Contact us to discuss available options.</p>

<h3>Why choose a local Houston bail bond company?</h3>
<p>A local company understands <a href="/harris-county-bail-bonds/" class="text-[#C9A84C] hover:underline">Harris County</a> jail procedures, court systems, and processing timelines. This local experience often results in faster service and smoother communication.</p>

<h3>Who can put up collateral?</h3>
<p>The defendant or a friend or family member may offer collateral. It is important to consider offering collateral very carefully. If the defendant "skips" or doesn't show up for trial, any collateral will be forfeited — so it is your responsibility to make sure the defendant makes his appearances.</p>
`

export default function Faq() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <ServicePageLayout
        page={{ content: { rendered: faqContent } }}
        slug="faq"
        breadcrumb="FAQ"
      />
    </>
  )
}
