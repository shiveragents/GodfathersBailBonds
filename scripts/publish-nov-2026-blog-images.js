#!/usr/bin/env node
/**
 * Generate & upload featured images for November 2026 blog posts.
 * - Renders branded 1200×630 PNG from SVG via sharp/librsvg
 * - Uploads each asset to Sanity
 * - Patches the matching post document with mainImage + alt text
 */

const fs   = require('fs')
const path = require('path')
const sharp = require('sharp')
const { createClient } = require('@sanity/client')

// ── Load .env.local ───────────────────────────────────────────────────────────
const envPath = path.join(__dirname, '..', '.env.local')
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^([A-Z_0-9]+)="?([^"\n]+)"?$/)
    if (m) process.env[m[1]] = m[2].trim()
  }
}

const SANITY_PROJECT_ID = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'uv7zig89'
const SANITY_DATASET   = process.env.NEXT_PUBLIC_SANITY_DATASET    || 'production'
const SANITY_API_TOKEN = process.env.SANITY_API_TOKEN

if (!SANITY_API_TOKEN) { console.error('ERROR: SANITY_API_TOKEN missing'); process.exit(1) }

const client = createClient({
  projectId: SANITY_PROJECT_ID,
  dataset:   SANITY_DATASET,
  apiVersion: '2024-01-01',
  token:     SANITY_API_TOKEN,
  useCdn:    false,
})

// ── Word-wrap helper (returns array of lines) ─────────────────────────────────
function wrapText(text, maxChars) {
  const words = text.split(' ')
  const lines = []
  let current = ''
  for (const word of words) {
    if ((current + (current ? ' ' : '') + word).length <= maxChars) {
      current += (current ? ' ' : '') + word
    } else {
      if (current) lines.push(current)
      current = word
    }
  }
  if (current) lines.push(current)
  return lines
}

// ── SVG template ─────────────────────────────────────────────────────────────
// 1200×630, dark brand, gold accents, badge, category tag, title
function buildSvg({ title, category, badge }) {
  const W = 1200
  const H = 630

  // Wrap title — max ~32 chars/line at large size, ~42 at medium
  const titleLines = wrapText(title, 34)
  const fontSize   = titleLines.length <= 2 ? 58 : titleLines.length === 3 ? 50 : 44
  const lineHeight = fontSize * 1.25
  const totalTitleH = titleLines.length * lineHeight
  // Vertically center the title block in the lower 70% of the card
  const titleAreaTop = H * 0.22
  const titleAreaH   = H * 0.55
  const titleStartY  = titleAreaTop + (titleAreaH - totalTitleH) / 2 + fontSize

  const tspans = titleLines
    .map((line, i) => `<tspan x="80" dy="${i === 0 ? 0 : lineHeight}">${escXml(line)}</tspan>`)
    .join('\n        ')

  // Decorative diagonal lines (subtle texture)
  const diagonals = Array.from({ length: 18 }, (_, i) => {
    const x = i * 80 - 200
    return `<line x1="${x}" y1="0" x2="${x + 900}" y2="${H}" stroke="#C9A84C" stroke-width="0.6" opacity="0.08"/>`
  }).join('\n  ')

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"
     xmlns="http://www.w3.org/2000/svg">

  <!-- Background -->
  <rect width="${W}" height="${H}" fill="#0d0d0d"/>

  <!-- Diagonal texture -->
  ${diagonals}

  <!-- Left gold bar -->
  <rect x="0" y="0" width="6" height="${H}" fill="#C9A84C"/>

  <!-- Bottom gold strip -->
  <rect x="0" y="${H - 5}" width="${W}" height="5" fill="#C9A84C" opacity="0.5"/>

  <!-- Dark overlay panel for text legibility -->
  <rect x="0" y="${H * 0.18}" width="${W * 0.82}" height="${H * 0.65}" fill="#0d0d0d" opacity="0.88"/>

  <!-- Category pill -->
  <rect x="80" y="${titleAreaTop - 44}" width="${category.length * 11 + 32}" height="34"
        rx="17" fill="#C9A84C" opacity="0.15"/>
  <text x="96" y="${titleAreaTop - 21}"
        font-family="sans-serif" font-size="15" font-weight="700"
        fill="#C9A84C" letter-spacing="2">
    ${escXml(category.toUpperCase())}
  </text>

  <!-- Title -->
  <text x="80" y="${titleStartY}"
        font-family="sans-serif" font-size="${fontSize}" font-weight="700"
        fill="#FFFFFF" leading="${lineHeight}">
    ${tspans}
  </text>

  <!-- Gold divider under title -->
  <rect x="80" y="${titleStartY + totalTitleH + 6}" width="64" height="4" rx="2" fill="#C9A84C"/>

  <!-- Brand name -->
  <text x="80" y="${H - 46}"
        font-family="sans-serif" font-size="18" font-weight="700"
        fill="#C9A84C" letter-spacing="1.5">
    GODFATHER'S BAIL BONDS
  </text>
  <text x="80" y="${H - 24}"
        font-family="sans-serif" font-size="14" fill="#666666" letter-spacing="0.5">
    godfathersbailbonds.us  •  713-224-3600  •  Licensed  •  24/7
  </text>

  <!-- Badge / shield icon (top-right) -->
  <g transform="translate(${W - 200}, 40)">
    <!-- Shield shape -->
    <path d="M80,0 L160,30 L160,100 Q160,160 80,190 Q0,160 0,100 L0,30 Z"
          fill="#C9A84C" opacity="0.12"/>
    <path d="M80,10 L150,36 L150,100 Q150,153 80,180 Q10,153 10,100 L10,36 Z"
          fill="none" stroke="#C9A84C" stroke-width="2" opacity="0.4"/>
    <!-- Badge text -->
    <text x="80" y="100" font-family="sans-serif" font-size="13" font-weight="700"
          fill="#C9A84C" text-anchor="middle" opacity="0.8">
      ${escXml(badge)}
    </text>
    <text x="80" y="118" font-family="sans-serif" font-size="11"
          fill="#C9A84C" text-anchor="middle" opacity="0.6">
      HARRIS COUNTY
    </text>
    <text x="80" y="136" font-family="sans-serif" font-size="11"
          fill="#C9A84C" text-anchor="middle" opacity="0.6">
      BAIL BONDS
    </text>
  </g>

</svg>`
}

function escXml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

// ── Blog definitions ──────────────────────────────────────────────────────────
const blogs = [
  {
    slug:     'thanksgiving-dwi-no-refusal-weekend-harris-county',
    title:    'Thanksgiving Weekend DWI Arrests in Harris County: No Refusal Weekends, Blood Warrants & Bail',
    category: 'DWI Enforcement',
    badge:    'NO REFUSAL',
    alt:      'Thanksgiving DWI No Refusal Weekend Harris County — bail bond information',
    filename: 'thanksgiving-dwi-no-refusal-harris-county.png',
  },
  {
    slug:     'how-to-get-bail-reduced-harris-county',
    title:    'Can You Get Your Bail Reduced in Harris County? Bond Reduction Motions Explained',
    category: 'Bail Reduction',
    badge:    'BOND REDUCTION',
    alt:      'How to get bail reduced in Harris County Texas — bond reduction motion',
    filename: 'bail-reduction-harris-county-texas.png',
  },
  {
    slug:     'how-to-surrender-a-bail-bond-in-texas',
    title:    'How to Surrender a Bail Bond in Texas: Bond Surrender, Exoneration & Getting Off the Bond',
    category: 'Bond Surrender',
    badge:    'SURRENDER',
    alt:      'How to surrender a bail bond in Texas — bond exoneration and cosigner rights',
    filename: 'bail-bond-surrender-texas.png',
  },
  {
    slug:     'probation-violation-bail-bonds-houston',
    title:    'Probation Violation Arrest in Houston: Can You Get a Bond After Being Taken Back to Jail in Texas?',
    category: 'Probation Violation',
    badge:    'BLUE WARRANT',
    alt:      'Probation violation bail bonds Houston Texas — can you get a bond',
    filename: 'probation-violation-bail-bonds-houston.png',
  },
]

// ── Main ─────────────────────────────────────────────────────────────────────
async function run() {
  console.log('=== Generating & Uploading Blog Images ===\n')

  // Fetch all posts to get their _id
  const sanityPosts = await client.fetch(`*[_type == "post"]{ _id, "slug": slug.current }`)
  const slugToId = {}
  for (const p of sanityPosts) slugToId[p.slug] = p._id

  for (const blog of blogs) {
    console.log(`\n[${blog.slug}]`)

    // 1. Build SVG
    const svg = buildSvg({ title: blog.title, category: blog.category, badge: blog.badge })

    // 2. Convert SVG → PNG via sharp
    console.log('  Rendering SVG → PNG…')
    let pngBuffer
    try {
      pngBuffer = await sharp(Buffer.from(svg), { density: 144 })
        .resize(1200, 630)
        .png({ compressionLevel: 8 })
        .toBuffer()
      console.log(`  PNG size: ${(pngBuffer.length / 1024).toFixed(1)} KB`)
    } catch (err) {
      console.error(`  ✗ Render failed: ${err.message}`)
      continue
    }

    // 3. Upload to Sanity
    console.log('  Uploading to Sanity…')
    let asset
    try {
      asset = await client.assets.upload('image', pngBuffer, {
        filename:    blog.filename,
        contentType: 'image/png',
      })
      console.log(`  ✓ Asset uploaded: ${asset._id}`)
    } catch (err) {
      console.error(`  ✗ Upload failed: ${err.message}`)
      continue
    }

    // 4. Patch the post
    const postId = slugToId[blog.slug]
    if (!postId) {
      console.error(`  ✗ Post not found in Sanity for slug: ${blog.slug}`)
      continue
    }

    try {
      await client.patch(postId).set({
        mainImage: {
          _type: 'image',
          asset: { _type: 'reference', _ref: asset._id },
          alt: blog.alt,
        },
      }).commit()
      console.log(`  ✓ Post patched with mainImage`)
    } catch (err) {
      console.error(`  ✗ Patch failed: ${err.message}`)
    }
  }

  console.log('\n=== Done ===')
  console.log('All images generated, uploaded, and attached to posts.')
  for (const b of blogs) {
    console.log(`  https://godfathersbailbonds.us/${b.slug}/`)
  }
}

run().catch((err) => { console.error('Fatal:', err); process.exit(1) })
