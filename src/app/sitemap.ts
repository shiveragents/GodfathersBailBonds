import { getAllPostsForSitemap } from '@/lib/sanity'
import { SITE_URL } from '@/lib/site'

type ChangeFreq = 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never'

const STATIC_PAGES: Array<{ path: string; changeFrequency: ChangeFreq; priority: number }> = [
  { path: '/',                            changeFrequency: 'weekly',  priority: 1.0 },
  { path: '/contact-us/',                 changeFrequency: 'monthly', priority: 0.9 },
  { path: '/harris-county-bail-bonds/',   changeFrequency: 'monthly', priority: 0.9 },
  { path: '/houston-bail-bonds/',         changeFrequency: 'monthly', priority: 0.9 },
  { path: '/the-bail-bonds-process/',     changeFrequency: 'monthly', priority: 0.8 },
  { path: '/types-of-bonds/',             changeFrequency: 'monthly', priority: 0.8 },
  { path: '/what-is-bail/',               changeFrequency: 'monthly', priority: 0.8 },
  { path: '/faq/',                        changeFrequency: 'monthly', priority: 0.7 },
  { path: '/about-us/',                   changeFrequency: 'monthly', priority: 0.7 },
  { path: '/blog/',                       changeFrequency: 'weekly',  priority: 0.6 },
]

function toValidDate(dateStr: string | null | undefined): Date | undefined {
  if (!dateStr) return undefined
  const d = new Date(dateStr)
  return isNaN(d.getTime()) ? undefined : d
}

export default async function sitemap() {
  let postUrls: { url: string; lastModified?: Date; changeFrequency: ChangeFreq; priority: number }[] = []

  try {
    const posts = await getAllPostsForSitemap()
    postUrls = posts.map((p) => ({
      url: `${SITE_URL}/${p.slug}/`,
      lastModified: toValidDate(p.date),
      changeFrequency: 'monthly',
      priority: 0.5,
    }))
  } catch {
    // If Sanity is unavailable, return static pages only
  }

  const staticUrls = STATIC_PAGES.map(({ path, changeFrequency, priority }) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency,
    priority,
  }))

  return [...staticUrls, ...postUrls]
}
