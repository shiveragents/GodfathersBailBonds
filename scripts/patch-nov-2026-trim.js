#!/usr/bin/env node
/**
 * Patch November 2026 posts: trim all 4 articles to 600–750 words
 * and fix meta descriptions to ≤155 chars.
 */

const fs = require('fs')
const path = require('path')
const { createClient } = require('@sanity/client')

const envPath = path.join(__dirname, '..', '.env.local')
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^([A-Z_0-9]+)="?([^"\n]+)"?$/)
    if (m) process.env[m[1]] = m[2].trim()
  }
}

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'uv7zig89',
  dataset:   process.env.NEXT_PUBLIC_SANITY_DATASET    || 'production',
  apiVersion: '2024-01-01',
  token:     process.env.SANITY_API_TOKEN,
  useCdn:    false,
})

if (!process.env.SANITY_API_TOKEN) { console.error('SANITY_API_TOKEN missing'); process.exit(1) }

const patches = [

  // ── 1 · Thanksgiving DWI ──────────────────────────────────────────────────
  {
    slug: 'thanksgiving-dwi-no-refusal-weekend-harris-county',
    metaDescription: 'Harris County activates No Refusal Weekend enforcement every Thanksgiving. Learn how blood warrants work and what DWI bail looks like in Harris County.',
    bodyHtml: `
<h2>What Is a No Refusal Weekend in Texas?</h2>
<p>Thanksgiving is one of the most heavily enforced periods for DWI arrests in Harris County. Law enforcement agencies activate what are called No Refusal Weekend protocols, coordinating with prosecutors and magistrates who are available around the clock to issue blood warrants for drivers who refuse a breathalyzer. Under Texas Transportation Code §724.012, a peace officer can require a blood specimen when a driver refuses a breath test — with a valid warrant. No Refusal Weekend simply makes that warrant process faster, often completed within minutes of a refusal at a DWI stop.</p>
<p>The practical result: refusing to blow does not end the investigation. During Thanksgiving weekend in Harris County, the Houston Police Department and collaborating agencies have magistrates pre-positioned at or near processing facilities expressly for this purpose.</p>

<h2>Blood Warrants and Implied Consent</h2>
<p>A blood warrant is a standard search warrant issued by a magistrate authorizing law enforcement to draw blood from a DWI suspect. The affidavit must establish probable cause based on the officer's observations — impaired driving indicators, failed field sobriety tests, and the driver's refusal. Blood evidence is generally considered more reliable in court than breath tests and is harder to challenge on procedural grounds.</p>
<p>Refusing a chemical test also triggers Texas's implied consent law under Transportation Code Chapter 724. By driving on Texas roads, every driver consents to submit to a chemical test upon lawful arrest for DWI. First-time refusal results in a 180-day civil license suspension; a second refusal carries a two-year suspension. This administrative penalty runs alongside any criminal proceedings and is separate from the DWI case itself.</p>

<h2>DWI Bail in Harris County: What to Expect</h2>
<p>After a DWI arrest in Harris County, bail is set at an initial hearing before a magistrate, typically within 24 hours. The amount varies based on the specific charge and the defendant's history. A standard first-offense DWI is a Class B misdemeanor. Several circumstances push bail significantly higher: a BAC of 0.15 or higher elevates the charge to a Class A misdemeanor; a child passenger under 15 makes it a felony; prior DWI convictions raise both the charge level and the expected bail amount; and an accident involving injury or death adds further weight.</p>
<p>Judges may also impose conditions of release for DWI defendants, including installation of an ignition interlock device on any vehicle the defendant drives and a prohibition on alcohol consumption during the pretrial period. Once bail is set, a licensed bondsman can post a <a href="/the-bail-bonds-process/">surety bond</a> and begin the release process. Godfather's Bail Bonds handles <a href="/harris-county-bail-bonds/">Harris County DWI bail bonds</a> 24 hours a day, every day of the year including Thanksgiving. <a href="/contact-us/">Contact us</a> as soon as a bail amount is set.</p>

<h3>What does No Refusal Weekend mean in Harris County?</h3>
<p>During No Refusal Weekends, prosecutors and magistrates are available around the clock to issue blood warrants for DWI suspects who refuse a breath test. Refusal does not prevent law enforcement from obtaining blood evidence — Harris County is equipped to issue warrants within minutes during these enforcement periods.</p>

<h3>Can I refuse a blood draw during No Refusal Weekend in Texas?</h3>
<p>You can refuse, but a magistrate can authorize a compelled blood draw by warrant anyway. Refusing also triggers an automatic Administrative License Revocation under Texas Transportation Code Chapter 724 — a civil license suspension separate from and in addition to any criminal case.</p>

<h3>How high is bail for a DWI arrest in Harris County?</h3>
<p>Bail varies based on the charge and the defendant's history. Aggravating factors — a BAC at or above 0.15, a child passenger, an accident causing injury, or a prior DWI conviction — can push bail substantially higher than a standard first-offense amount. A magistrate sets the amount within 24 hours of arrest.</p>

<h3>How fast can a bondsman get someone released after a Thanksgiving DWI arrest?</h3>
<p>Once bail is set and a bondsman receives the necessary paperwork and payment, a surety bond can typically be posted within a few hours. Release from Harris County Jail follows after the bond is processed by the facility, which may take several additional hours depending on volume.</p>
`,
  },

  // ── 2 · Bail Reduction ────────────────────────────────────────────────────
  {
    slug: 'how-to-get-bail-reduced-harris-county',
    metaDescription: 'Bail set too high in Harris County? Learn how to file a motion to reduce bond in Texas and what judges consider at a bond reduction hearing.',
    bodyHtml: `
<h2>Can Bail Be Changed After It Is Set in Texas?</h2>
<p>Under Texas Code of Criminal Procedure Chapter 17, courts retain the authority to modify bail at any point before a case reaches trial. If a magistrate or judge sets bail at an amount a defendant or their family cannot realistically afford — even with a bondsman's help — there is a formal legal avenue to request a lower figure. Bond reduction is not automatic, and it is not guaranteed, but it is a standard legal tool that defense attorneys regularly pursue in Harris County when bail is set disproportionately high relative to the charge or the defendant's circumstances.</p>

<h2>Two Legal Paths to a Lower Bond</h2>
<p>The most common route is a Motion to Reduce Bond filed in the trial court where the charge is pending. The defense attorney files a written motion arguing that the current amount is excessive under Texas Code of Criminal Procedure Art. 17.15 and requests a hearing before the assigned judge. Both sides present arguments and evidence at the hearing, and the judge rules based on the full record.</p>
<p>A second option — used in more complex situations — is a Writ of Habeas Corpus petition filed in a higher court. This challenges the legality of continued detention at the current bail level and is typically reserved for cases where bail is denied entirely or is set at an amount that functions as an effective denial of release.</p>

<h2>What Judges Consider at a Reduction Hearing</h2>
<p>At a bail reduction hearing, the judge weighs the factors set out in Texas Code of Criminal Procedure Art. 17.15: the nature and severity of the charged offense; the defendant's criminal history and any prior bond forfeitures; community ties including employment, length of residency, and family relationships; the defendant's financial ability to meet the current amount; and the safety of any alleged victim and the broader community. No single factor controls; judges evaluate the full picture.</p>
<p>Useful evidence at a reduction hearing includes pay stubs or employer letters confirming stable employment, proof of long-term residency in Harris County, letters of support from family or community members, and documentation of financial circumstances. In nonviolent cases involving defendants with clean records and deep community ties, a well-supported motion can result in a meaningful reduction.</p>

<h2>Using a Bondsman and Filing for Reduction at the Same Time</h2>
<p>Some families assume that if a bondsman can post the current bond, there is no reason to also pursue a reduction. In fact, both paths can run simultaneously. A bondsman posts the current bond to secure immediate release; the attorney pursues a reduction motion in parallel. If the reduction succeeds, the terms may be adjusted accordingly. For more on how bail works and your options, see our pages on the <a href="/the-bail-bonds-process/">bail bond process</a>, <a href="/what-is-bail/">what bail is</a>, and the <a href="/types-of-bonds/">types of bonds</a> available. Godfather's Bail Bonds handles <a href="/harris-county-bail-bonds/">Harris County bail bonds</a> at any hour — <a href="/contact-us/">contact us</a> any time.</p>

<h3>Can bail be reduced after it has already been set in Texas?</h3>
<p>Yes. Texas courts retain the authority to modify bail at any time before trial. A defense attorney can file a Motion to Reduce Bond in the trial court, or in more complex situations, pursue a Writ of Habeas Corpus to challenge the bail amount in a higher court.</p>

<h3>What does a judge weigh at a bail reduction hearing in Harris County?</h3>
<p>Under Texas Code of Criminal Procedure Art. 17.15, judges consider the nature and severity of the charge, the defendant's criminal history, community ties such as employment and residency, the ability to pay the current amount, and the safety of any alleged victim and the community.</p>

<h3>How long does it take to schedule a bond reduction hearing in Harris County?</h3>
<p>Timing depends on court docket load. Some hearings are scheduled within days of a motion being filed; others may take longer. An experienced local defense attorney will know the scheduling norms of the specific court where the case is pending.</p>

<h3>Should I wait for a reduction hearing before contacting a bondsman?</h3>
<p>No. A bondsman can secure immediate release while the reduction motion is pending. The two approaches are not mutually exclusive, and remaining in custody while waiting for a hearing can have real consequences for employment, family obligations, and the ability to assist in one's own defense preparation.</p>
`,
  },

  // ── 3 · Bond Surrender ────────────────────────────────────────────────────
  {
    slug: 'how-to-surrender-a-bail-bond-in-texas',
    metaDescription: 'Learn how bond surrender works in Texas — when a bondsman can return a defendant to custody, how cosigners can exit a bond, and what happens to the premium.',
    bodyHtml: `
<h2>What Does Surrendering a Bail Bond Mean in Texas?</h2>
<p>When a licensed bail bondsman posts a surety bond, they take on a legal obligation to guarantee that the defendant will appear in court. If the bondsman concludes that the defendant is unlikely to appear — or that continuing the bond creates an unacceptable risk — they have the statutory authority under Texas Occupations Code §1704.207 to surrender the defendant back to custody without obtaining a separate arrest warrant. Once the bondsman files the appropriate paperwork with the court, the bond is exonerated, meaning their financial obligation on that case ends.</p>
<p>Surrender does not automatically resolve the defendant's underlying case. It ends the current bond arrangement. The defendant is rebooked and held until a new bond is posted or the court sets different release conditions.</p>

<h2>Common Reasons a Bondsman Surrenders a Defendant</h2>
<p>Bondsmen do not surrender defendants lightly, but several circumstances may make it necessary:</p>
<ul>
  <li><strong>New arrest</strong> — a defendant picked up on a new criminal charge creates serious financial exposure for the bondsman on the original case</li>
  <li><strong>Bond condition violations</strong> — skipping check-ins, leaving the state, or contacting a protected victim</li>
  <li><strong>Cosigner withdrawal</strong> — a cosigner who formally requests to be released from the bond obligates the bondsman to reassess the entire arrangement</li>
  <li><strong>False information</strong> — if the defendant or cosigner provided inaccurate information when the bond was written</li>
  <li><strong>Flight risk</strong> — credible evidence the defendant plans to miss a court appearance</li>
</ul>
<p>A bondsman is not required to give advance notice before surrendering a defendant, though many will attempt to resolve minor compliance concerns through direct contact before taking formal action.</p>

<h2>Cosigner Rights: Can You Get Off a Bail Bond in Texas?</h2>
<p>A cosigner — also called an indemnitor — is the person who agrees to share financial responsibility with the bondsman if the defendant fails to appear. In Texas, a cosigner can formally request to be released from their obligation by notifying the bondsman in writing. When a cosigner withdraws support, the bondsman is not required to continue the bond and may surrender the defendant to custody. This can be a difficult decision, but it is a legal right available to cosigners who have good reason to believe the defendant will not comply with the terms of release.</p>
<p>Cosigners carry real legal and financial exposure. If the defendant skips court, the cosigner can be held responsible for the full bond amount. Understanding this obligation before signing — and contacting the bondsman early if circumstances change — is essential.</p>

<h2>What Happens to the Premium After Surrender?</h2>
<p>Bail bond premiums in Texas are non-refundable, even when a bond ends by surrender before the case concludes. The premium compensates the bondsman for the risk they accepted at the time the bond was posted, and that risk existed from the moment the bond was written. Bond exoneration — the official legal discharge of the bondsman's obligation — occurs either when the case concludes or when a surrendered defendant is rebooked and the court processes the surrender filing.</p>
<p>Godfather's Bail Bonds will explain every aspect of the cosigner obligation clearly before any paperwork is signed. We handle <a href="/harris-county-bail-bonds/">Harris County bail bonds</a> across all charge types and are available 24/7 to answer questions about the <a href="/the-bail-bonds-process/">bail bond process</a> and <a href="/what-is-bail/">how bail works</a>. <a href="/contact-us/">Contact us</a> any time.</p>

<h3>Can a bondsman in Texas surrender a defendant without a warrant?</h3>
<p>Yes. Under Texas Occupations Code §1704.207, a licensed surety bondsman may arrest and surrender a defendant to the appropriate custodial authority at any time before bond forfeiture, without obtaining a separate arrest warrant.</p>

<h3>Can a cosigner remove themselves from a bail bond in Texas?</h3>
<p>Yes. A cosigner can formally notify the bondsman in writing that they are withdrawing their support. The bondsman is not required to continue holding the bond at that point and may surrender the defendant to custody. The cosigner's written withdrawal effectively ends their financial obligation — but it also ends the defendant's current release.</p>

<h3>Is the bail bond premium refunded if the bond is surrendered?</h3>
<p>No. Bail bond premiums in Texas are earned when the bond is posted and are non-refundable, even if the bond ends before the case concludes. This applies whether the bond ends by surrender, exoneration at case conclusion, or any other means.</p>

<h3>What is bond exoneration in Texas?</h3>
<p>Bond exoneration is the official discharge of the bondsman's financial obligation. It occurs when the criminal case concludes — by conviction, acquittal, dismissal, or plea — or when the bondsman surrenders the defendant and files the appropriate paperwork with the court confirming the defendant is back in custody.</p>
`,
  },

  // ── 4 · Probation Violation Bond ─────────────────────────────────────────
  {
    slug: 'probation-violation-bail-bonds-houston',
    metaDescription: 'Arrested for a probation violation in Houston? Learn how blue warrants work, when Texas courts set bond after a probation arrest, and what to do first.',
    bodyHtml: `
<h2>How Probation Violation Arrests Work in Texas</h2>
<p>Community supervision in Texas comes with specific conditions a defendant must follow. When a probation officer believes those conditions have been violated, they file a report. The prosecutor reviews it and, if warranted, files a Motion to Revoke (MTR) or Motion to Adjudicate Guilt. If the judge finds probable cause, they issue an arrest warrant — commonly called a blue warrant — directing law enforcement to take the probationer into custody immediately.</p>
<p>Violations can be technical (missed check-in, failed drug test, failure to complete required programming) or substantive (a new criminal arrest). Both can result in a blue warrant, though substantive violations typically generate a stronger prosecutorial response and reduce the likelihood of bond being set.</p>

<h2>What Is a Blue Warrant?</h2>
<p>A blue warrant is an arrest warrant issued in connection with a Motion to Revoke Probation. The name is a holdover from when these warrants were printed on blue paper in Texas. What sets a blue warrant apart from a standard criminal arrest warrant is its effect on pretrial release. When someone is arrested on a blue warrant, they are typically held without bail by default while the revocation proceeding is pending — unlike a standard criminal arrest, where a magistrate must set bail within 24 hours under Texas law.</p>
<p>This distinction surprises many families. A person arrested on new criminal charges will see a magistrate quickly. A person arrested on a blue warrant may remain in custody for weeks before the revocation hearing is scheduled, with no automatic bond-setting process.</p>

<h2>Can You Get a Bond After a Probation Violation Arrest?</h2>
<p>Not automatically. Texas law does not give defendants arrested on blue warrants the same bail rights that apply to new criminal charges. The judge who originally placed the defendant on probation retains jurisdiction and has broad discretion to hold the defendant without bond until the revocation hearing.</p>
<p>However, courts in Harris County do sometimes set a bond on probation violation cases. Circumstances that may favor bond being set include: the violation is technical rather than a new crime; the defendant has a strong history of compliance throughout the supervision period; the original offense was nonviolent; and a defense attorney files a formal written motion requesting bond with supporting evidence. Whether and how much bail is set depends heavily on the judge and how the motion is presented.</p>

<h2>What to Do Immediately After a Probation Violation Arrest in Houston</h2>
<p>Speed matters after a blue warrant arrest. The most important steps are:</p>
<ol>
  <li><strong>Contact a defense attorney immediately.</strong> An attorney familiar with the specific court can file a motion for bond promptly and prepare the revocation hearing defense. The standard of proof at a revocation hearing is preponderance of the evidence — lower than a criminal trial — which means strong documentary evidence of compliance matters significantly.</li>
  <li><strong>Gather compliance documentation.</strong> Pay stubs, completed program certificates, clean drug test records, and check-in logs all support both a bond motion and the revocation defense at the hearing.</li>
  <li><strong>Contact a bondsman.</strong> If the court sets a bond amount, Godfather's Bail Bonds can act immediately. We handle <a href="/harris-county-bail-bonds/">Harris County bail bonds</a> for probation violation cases around the clock. Understanding <a href="/what-is-bail/">how bail works</a> in this context and knowing the <a href="/types-of-bonds/">types of bonds</a> available helps families act without delay. <a href="/contact-us/">Contact us</a> any time — we are available 24/7.</li>
</ol>

<h3>What is a blue warrant in Texas?</h3>
<p>A blue warrant is an arrest warrant issued for a defendant alleged to have violated the conditions of their community supervision. Unlike a standard criminal arrest, a blue warrant typically results in the defendant being held without bail pending a probation revocation hearing before the original sentencing judge.</p>

<h3>Can you get a bond after a probation violation arrest in Houston?</h3>
<p>There is no automatic right to bond after a blue warrant arrest in Texas. However, Harris County courts do sometimes set bond on probation cases — particularly for technical violations, defendants with strong compliance histories, and when a defense attorney files a formal motion requesting bond with supporting evidence.</p>

<h3>What is the standard of proof at a probation revocation hearing in Texas?</h3>
<p>The state must prove the violation by a preponderance of the evidence — more likely than not. This is significantly lower than the beyond-a-reasonable-doubt standard at a criminal trial, making strong documentary evidence of compliance especially important at a revocation hearing.</p>

<h3>How long can someone be held after a blue warrant arrest in Harris County?</h3>
<p>There is no fixed statutory deadline requiring a revocation hearing within a set number of days after a blue warrant arrest. The timeline depends on court scheduling. Retaining a defense attorney immediately gives your loved one the best chance of an early hearing and bond relief.</p>
`,
  },
]

// ─── RUN ─────────────────────────────────────────────────────────────────────
async function run() {
  console.log('=== Patching November 2026 Posts (word-count trim + meta fixes) ===\n')

  const existing = await client.fetch(`*[_type == "post"]{ "slug": slug.current, _id }`)
  const slugToId = {}
  for (const p of existing) slugToId[p.slug] = p._id

  for (const patch of patches) {
    const id = slugToId[patch.slug]
    if (!id) { console.log(`✗ Not found: ${patch.slug}`); continue }

    // Strip tags to count words
    const text = patch.bodyHtml.replace(/<[^>]+>/g, ' ').replace(/\s+/g,' ').trim()
    const wc = text.split(' ').filter(w => w.length > 0).length

    process.stdout.write(`\nPatching: ${patch.slug}\n  Word count: ${wc}\n  MetaDesc: ${patch.metaDescription.length} chars\n`)

    if (wc < 600 || wc > 750) {
      console.log(`  ⚠ Word count ${wc} is outside 600–750 range`)
    }

    try {
      await client.patch(id).set({
        bodyHtml: patch.bodyHtml,
        metaDescription: patch.metaDescription,
      }).commit()
      console.log('  ✓ Patched successfully')
    } catch (err) {
      console.log(`  ✗ Failed: ${err.message}`)
    }

    await new Promise(r => setTimeout(r, 300))
  }

  console.log('\n=== Done ===')
}

run().catch(err => { console.error('Fatal:', err); process.exit(1) })
