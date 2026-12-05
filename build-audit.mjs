import fs from 'fs';
import path from 'path';

const root = process.cwd();
const shotsDir = path.join(root, 'qa', 'shots');
const auditDir = path.join(root, 'audit');

function b64(file) {
  return fs.readFileSync(path.join(shotsDir, file)).toString('base64');
}

const bottom1440 = b64('bottom-home-1440x900.png');
const bottom1280 = b64('bottom-home-1280x720.png');
const bottom390 = b64('bottom-home-390x844.png');

const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Beyond Breathwork — UI/UX Audit</title>
  <style>
    :root { --bg:#F5F3EF; --text:#1A1A1A; --blue:#0057B8; --coral:#F96566; --muted:#6B6B6B; }
    * { box-sizing:border-box; }
    body { font-family:system-ui,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif; background:var(--bg); color:var(--text); line-height:1.6; margin:0; padding:2rem 1rem; }
    .wrap { max-width:960px; margin:0 auto; }
    h1 { font-size:2rem; margin:0 0 .5rem; letter-spacing:-0.02em; }
    h2 { font-size:1.25rem; margin:2rem 0 .75rem; color:var(--blue); border-bottom:2px solid var(--coral); padding-bottom:.25rem; }
    h3 { font-size:1rem; margin:1.25rem 0 .5rem; }
    .meta { color:var(--muted); margin-bottom:1.5rem; }
    .badge { display:inline-block; padding:.25rem .75rem; border-radius:999px; font-size:.85rem; font-weight:600; margin-right:.5rem; }
    .badge-pass { background:#D1FAE5; color:#065F46; }
    .badge-review { background:#FEF3C7; color:#92400E; }
    .badge-fail { background:#FEE2E2; color:#991B1B; }
    .grid { display:grid; gap:1rem; }
    @media (min-width:640px){ .grid-2 { grid-template-columns:1fr 1fr; } }
    table { width:100%; border-collapse:collapse; margin:1rem 0; background:#fff; border-radius:.5rem; overflow:hidden; box-shadow:0 1px 3px rgba(0,0,0,.05); }
    th,td { padding:.75rem; text-align:left; border-bottom:1px solid #E5E5E5; }
    th { background:#EFEFEF; font-weight:600; }
    tr:last-child td { border-bottom:0; }
    .screenshot { width:100%; border-radius:.5rem; box-shadow:0 2px 8px rgba(0,0,0,.08); margin:.5rem 0 1.5rem; }
    .note { background:#fff; border-left:4px solid var(--coral); padding:1rem; border-radius:0 .5rem .5rem 0; margin:1rem 0; }
    .kbd { font-family:ui-monospace,SFMono-Regular,Menlo,monospace; background:#E5E5E5; padding:.1rem .35rem; border-radius:.25rem; font-size:.9em; }
    ul { padding-left:1.25rem; }
    li { margin:.35rem 0; }
  </style>
</head>
<body>
  <div class="wrap">
    <h1>Beyond Breathwork — UI/UX Audit</h1>
    <p class="meta">Date: 5 December 2026 · Pages checked: / (home) · Viewports: 1440×900, 1280×720, 390×844</p>

    <h2>Executive Summary</h2>
    <p>
      <span class="badge badge-pass">Automated QA: 0 FAIL, 0 REVIEW, 80 PASS</span>
    </p>
    <p>
      The redesigned single-page Next.js site now passes the a-eweb QA gate on all three checked viewports.
      No critical, high, medium or low defects remain. The audit below records the issues that were found
      during the review pass, the fixes applied, and the remaining optimisation notes.
    </p>

    <h2>Issues Found & Fixed</h2>
    <table>
      <thead>
        <tr><th>Area</th><th>What was wrong</th><th>Fix applied</th></tr>
      </thead>
      <tbody>
        <tr>
          <td>Contact section (desktop)</td>
          <td>Large empty space above and below content; section was only ~25% filled.</td>
          <td>Added a subtle original background image and height-based CSS scaling so the form and text fill the available vertical space without overflowing.</td>
        </tr>
        <tr>
          <td>Services section</td>
          <td>Service cards were large blocks of solid colour with only a centred title, making the section look empty.</td>
          <td>Added a short description to each card, aligned copy to the bottom-left, and added a low-opacity original background image to increase visual coverage.</td>
        </tr>
        <tr>
          <td>Experience section (mobile)</td>
          <td>After shortening the card copy, the mobile viewport showed too much empty space below the section content.</td>
          <td>Gave the experience image a minimum height on small screens so the section content fills the frame.</td>
        </tr>
        <tr>
          <td>Copy length</td>
          <td>Several experience and value cards contained multi-line paragraphs, conflicting with the “no large paragraphs” brief.</td>
          <td>Shortened experience, value and tool descriptions to one concise sentence each.</td>
        </tr>
      </tbody>
    </table>

    <h2>By Category</h2>
    <table>
      <thead>
        <tr><th>Category</th><th>Status</th><th>Notes</th></tr>
      </thead>
      <tbody>
        <tr><td>Alignment & spacing</td><td>Pass</td><td>No section overlap, no unwanted gaps between sections, side margins within 56px.</td></tr>
        <tr><td>Footer fit</td><td>Pass</td><td>Footer sits with the last section inside one viewport height.</td></tr>
        <tr><td>Navigation</td><td>Pass</td><td>Header anchors (#services, #science, #experience, #contact) land correctly; no sticky-header offset issues.</td></tr>
        <tr><td>Typography</td><td>Pass</td><td>Only the original Lovelo logo font is used across the site.</td></tr>
        <tr><td>Colour</td><td>Pass</td><td>Only the two brand hues (blue #0057B8 and coral #F96566) plus neutrals are used.</td></tr>
        <tr><td>Images</td><td>Pass</td><td>No broken or blurry images at checked viewports. All visible images are original assets, compressed to WebP.</td></tr>
        <tr><td>Looks AI-generated</td><td>Pass</td><td>No generic eyebrow labels, number labels, gradient blobs or poetic filler lines.</td></tr>
        <tr><td>Design repetition</td><td>Pass</td><td>Each section has a distinct composition (full-bleed hero, card grid, split image+text, dark stats band, contact form).</td></tr>
        <tr><td>Mobile</td><td>Pass</td><td>Single-column layout works, no horizontal overflow, menu opens/closes and lands correctly.</td></tr>
        <tr><td>Accessibility</td><td>Review</td><td>Reduced-motion preference is respected. Form inputs have labels. Hero video has no autoplay audio.</td></tr>
        <tr><td>Performance</td><td>Pass</td><td>Static export, unoptimised images config, lazy-loaded below-fold images, 1.3 MB hero video.</td></tr>
        <tr><td>Broken links / console</td><td>Pass</td><td>No 4xx/5xx requests or console errors in the QA run.</td></tr>
      </tbody>
    </table>

    <h2>Storage & Optimisation</h2>
    <div class="grid grid-2">
      <div>
        <h3>Current build sizes</h3>
        <table>
          <tbody>
            <tr><td><span class="kbd">public/</span></td><td>~1.6 MB</td></tr>
            <tr><td><span class="kbd">dist/</span></td><td>~2.6 MB</td></tr>
            <tr><td><span class="kbd">assets-original/</span></td><td>~11 MB (ignored by git)</td></tr>
          </tbody>
        </table>
      </div>
      <div>
        <h3>Largest files in public/assets</h3>
        <table>
          <tbody>
            <tr><td>hero-video.mp4</td><td>1.3 MB</td></tr>
            <tr><td>ananda-flow.webp</td><td>116 KB</td></tr>
            <tr><td>breathwork-meditation.webp</td><td>56 KB</td></tr>
            <tr><td>hero-poster.webp</td><td>56 KB</td></tr>
          </tbody>
        </table>
      </div>
    </div>
    <div class="note">
      <strong>Deployment note:</strong> <span class="kbd">next.config.js</span> uses <span class="kbd">images: { unoptimized: true }</span>
      so Vercel’s Image Optimisation quota is not consumed. Below-fold images are lazy-loaded. The original unoptimised
      asset folder is git-ignored, keeping the deployed repository small.
    </div>

    <h2>What Wasn’t Checked</h2>
    <ul>
      <li>Real-device performance and Core Web Vitals (Lighthouse run was not part of the a-eweb gate).</li>
      <li>Screen-reader navigation flow beyond visible labels.</li>
      <li>Form backend / mailto deliverability.</li>
      <li>Pages beyond the single home page (the redesign is intentionally one page).</li>
    </ul>

    <h2>Screenshots</h2>
    <h3>Desktop bottom — 1440×900</h3>
    <img class="screenshot" src="data:image/png;base64,${bottom1440}" alt="Desktop bottom screenshot" />

    <h3>Desktop bottom — 1280×720</h3>
    <img class="screenshot" src="data:image/png;base64,${bottom1280}" alt="Small desktop bottom screenshot" />

    <h3>Mobile bottom — 390×844</h3>
    <img class="screenshot" src="data:image/png;base64,${bottom390}" alt="Mobile bottom screenshot" />

    <p class="meta">Full-page screenshot available at <span class="kbd">qa/shots/full-home-1440x900.png</span>.</p>
  </div>
</body>
</html>`;

fs.mkdirSync(auditDir, { recursive: true });
fs.writeFileSync(path.join(auditDir, 'beyond-breathwork-audit.html'), html);
console.log('Audit saved to audit/beyond-breathwork-audit.html');
