// Builds every page of the site. Change the details here, then run:  node tools/build.mjs <path to the installer>
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync, statSync } from 'node:fs';
import { basename } from 'node:path';

const VERSION = '2.1.0';
const RELEASED = '1 January 2027';
const EMAIL = ''; // support address; the contact page shows it as soon as it is filled in
const ISSUES = 'https://github.com/parixitc9/counterly_web/issues/new';
const installer = process.argv[2];
if (!installer) throw new Error('Give the path to the installer.');
const FILE = basename(installer), SHA = createHash('sha256').update(readFileSync(installer)).digest('hex').toUpperCase(), MB = Math.round(statSync(installer).size / 1048576);
const URL = `https://github.com/parixitc9/counterly_web/releases/download/v${VERSION}/${FILE}`;

const logo = '<svg viewBox="0 0 40 40" aria-hidden="true"><rect width="40" height="40" rx="10" fill="#3E76EA"/><path d="M28 13a11 11 0 1 0 0 14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>';
const ICON = {
  down: '<path d="M12 3v12m0 0-5-5m5 5 5-5M5 21h14"/>', scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2m10 0h2a2 2 0 0 1 2 2v2m0 10v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2M7 8v8m4-8v8m3-8v8m3-8v8"/>',
  book: '<path d="M4 4h12a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4zM8 9h8M8 13h5"/>', back: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>', people: '<circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2m1-17.87a4 4 0 0 1 0 7.75M21 21v-2a4 4 0 0 0-3-3.85"/>',
  print: '<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6z"/>', chart: '<path d="M3 3v18h18"/><path d="M8 17v-4m5 4V7m5 10v-7"/>', box: '<path d="M21 8v13H3V8M1 3h22v5H1zm9 9h4"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>', file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5"/>', send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
  pc: '<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8m-4-4v4"/>', net: '<path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 19.5h.01M2 9a15 15 0 0 1 20 0"/>', help: '<circle cx="12" cy="12" r="9"/><path d="M9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3m.1 4h.01"/>',
};
const i = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 24 24" aria-hidden="true">${ICON[n]}</svg>`;
const NAV = [['features', 'Features'], ['security', 'Security'], ['docs', 'Guide'], ['contact', 'Contact']];
const soon = '<span class="soon">Coming soon</span>';
const btn = '<a class="btn" href="download.html">' + i('down', 'down') + 'Download free</a>';
const card = ([icon, title, text], k = 0) => `<article data-reveal style="--i:${k % 3}"><span class="ico">${i(icon)}</span><h3>${title}</h3><p>${text}</p></article>`;
const head = (eyebrow, title, text = '', tag = 'h2') => `<div class="head" data-reveal><p class="eyebrow">${eyebrow}</p><${tag}>${title}</${tag}>${text ? `<p class="s20 muted">${text}</p>` : ''}</div>`;
const hero = (eyebrow, title, text) => `<section class="phero"><div class="glow g1" aria-hidden="true"></div><div class="wrap"><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p class="s20 muted">${text}</p></div></section>`;
const shot = (name, alt, w, h, eager) => `<figure class="shot"><img src="img/${name}.webp" width="${w}" height="${h}" alt="${alt}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}><figcaption class="s12 muted">Counterly ${VERSION.slice(0, 3)} with example data.</figcaption></figure>`;
const closing = `<section class="night cta-band"><div class="glow g1" aria-hidden="true"></div><div class="wrap" data-reveal><h2>Make your first bill today.</h2><p class="s20 muted" style="margin-top:20px">Free. No account, no key. Your records stay on your own PC.</p><div class="cta" style="justify-content:center">${btn}<a class="btn ghost-dark" href="docs.html">Read the guide</a></div></div></section>`;

function page(name, title, description, body) {
  const links = NAV.map(([h, t]) => `<li><a${h === name ? ' aria-current="page"' : ''} href="${h}.html">${t}</a></li>`).join('');
  writeFileSync(`${name}.html`, `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:type" content="website">
<meta property="og:image" content="https://counterlyweb.vercel.app/img/billing.webp">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400..700&display=swap">
<link rel="stylesheet" href="site.css">
<script>document.documentElement.className='js'+(matchMedia('(prefers-reduced-motion: reduce)').matches?'':' motion')</script>
<script src="site.js" defer></script>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="nav"><div class="wrap">
  <a class="brand s20" href="index.html" aria-label="Counterly home">${logo}Counterly</a>
  <ul class="links">${links}</ul>
  <a class="btn sm" href="download.html">Download</a>
  <details class="menu"><summary aria-label="Menu"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg></summary>
    <nav aria-label="Site">${NAV.map(([h, t]) => `<a href="${h}.html">${t}</a>`).join('')}<a href="download.html">Download</a></nav></details>
</div></header>
<main id="main">
${body}
</main>
<footer class="foot"><div class="wrap">
  <div class="foot-top">
    <div class="foot-brand"><a class="brand s20" href="index.html">${logo}Counterly</a><p class="s14">Free billing and stock for Indian shops. Runs on Windows. Your data stays on your PC.</p></div>
    <nav aria-label="Product"><h2>Product</h2><ul><li><a href="features.html">Features</a></li><li><a href="security.html">Security</a></li><li><a href="download.html">Download</a></li><li><a href="download.html#releases">Release notes</a></li></ul></nav>
    <nav aria-label="Help"><h2>Help</h2><ul><li><a href="docs.html">Guide</a></li><li><a href="docs.html#backup">Backup and restore</a></li><li><a href="docs.html#trouble">Troubleshooting</a></li><li><a href="contact.html">Contact</a></li></ul></nav>
    <nav aria-label="Legal"><h2>Legal</h2><ul><li><a href="privacy.html">Privacy policy</a></li><li><a href="terms.html">Terms of use</a></li></ul></nav>
  </div>
  <div class="foot-bottom s14"><span>© 2026 Counterly</span><span>Version ${VERSION} · Windows 10 and 11</span></div>
</div></footer>
</body>
</html>
`);
}

const FAQ = [
  ['Is it really free?', 'Yes. Counterly is free to download and use for your business. There is no key, account or trial period.'],
  ['Does it need internet?', 'No. Billing, stock, reports and backups all work offline. The app goes online only to check whether a newer version is out.'],
  ['My shop has no GST number. Can I use it?', 'Yes. Choose "Not registered for GST" during setup and your bills print without any GST. Composition shops get a Bill of Supply with the wording the scheme needs.'],
  ['Windows says "Windows protected your PC". Is that normal?', 'Yes, for now. The installer is not code-signed yet, so Windows asks first. Click More info, then Run anyway. You can check the file against the fingerprint on the <a href="download.html#verify">download page</a>.'],
  ['Is it in Hindi or Gujarati?', 'Yes, the main screens and printed bills. You can choose one language for the screen and another for bills. Some messages are still in English.'],
  ['Can I send bills on WhatsApp?', `${soon} For now, save the bill as a PDF and share it yourself.`],
  ['I used Counterly 1.0.7. Does my data move over?', 'Not automatically. Version 2.0 is a new app and installs beside the old one. Export your records from 1.0.7 to CSV, then import your products into 2.0. Your 1.0.7 records stay where they are.'],
  ['What can it not do yet?', 'It runs on one Windows PC. There is no Android, Mac, cloud sync or multi-branch version. It does not make government e-invoices (IRN) or file returns. For e-way bills it makes the file you upload to the portal.'],
];

page('index', 'Counterly · Free GST billing and stock for Indian shops', 'Free Windows billing app for Indian shops. GST invoices, UPI QR, udhaar, stock, returns and GSTR-1 export. Works offline, no account needed.', `
<section class="hero hero2"><div class="glow g1" aria-hidden="true"></div><div class="glow g2" aria-hidden="true"></div><div class="wrap">
  <div>
    <h1>Free billing and stock for your shop.</h1>
    <p class="s20 muted">GST bills, UPI QR, udhaar and stock on your own Windows PC. Works without internet. No account, no key.</p>
    <div class="cta">${btn}<a class="btn ghost" href="features.html">See what it does</a></div>
    <p class="meta s14 muted">Version ${VERSION} · Windows 10 and 11, 64-bit · ${MB} MB</p>
  </div>
  ${shot('billing', 'The billing screen: products on the left, the current bill with GST and total on the right', 2049, 1152, true)}
</div></section>
<section id="features"><div class="wrap">
  ${head('What it does', 'Everything the counter needs.')}
  <div class="grid">${[
    ['scan', 'Bill in seconds', 'Search or scan a barcode, change the rate or give a discount, and take cash, UPI, card, bank or part payment.'],
    ['file', 'The right bill for your shop', 'Regular GST, composition or not registered. Counterly prints a tax invoice, bill of supply or plain bill to match.'],
    ['print', 'A4 or receipt paper', 'Print on A4, 80 mm or 58 mm, or save a PDF. Bills carry a UPI QR code with the exact amount.'],
    ['people', 'Udhaar you can trust', 'See who owes what, record payments, and let part payments go to the ledger by themselves.'],
    ['back', 'Returns done properly', 'Take back some or all items on a credit note. Stock, udhaar, GST and profit all follow.'],
    ['chart', 'Reports and GSTR-1', 'Sales, profit and stock value for any dates, and a GSTR-1 file for your CA to check.'],
  ].map(card).join('')}</div>
  <a class="more" href="features.html">See every feature <span aria-hidden="true">→</span></a>
</div></section>
<section class="band"><div class="wrap split">
  ${head('Your numbers', 'Know how the shop is doing.', "Today's sales, this month's GST, money to collect and items running low, the moment you open the app.")}
  ${shot('dashboard', 'The dashboard with sales, stock value, customer dues and a seven-day chart', 2049, 1152)}
</div></section>
<section><div class="wrap split">
  ${shot('bill', 'An A4 tax invoice with HSN codes, CGST, SGST and a UPI QR code', 1260, 1200)}
  ${head('Your bills', 'Clear bills with everything GST asks for.', 'HSN codes, CGST and SGST or IGST, place of supply, amount in words, your logo and your bank details. Numbers restart each financial year.')}
</div></section>
<section class="band" id="how"><div class="wrap">
  ${head('How it works', 'From download to first bill in one sitting.')}
  <ol class="steps" data-reveal>
    <li><span class="n">01</span><h3>Install</h3><p>Download the installer and run it on your shop PC.</p></li>
    <li><span class="n">02</span><h3>Set up</h3><p>Four short steps: shop, GST status, bill paper and a recovery code for your backups.</p></li>
    <li><span class="n">03</span><h3>Add products</h3><p>Type them in, or import your whole list from Excel.</p></li>
    <li><span class="n">04</span><h3>Bill</h3><p>Press F2, scan or search, take payment and print.</p></li>
  </ol>
</div></section>
<section id="faq"><div class="wrap split" style="align-items:start">
  ${head('Questions', 'Before you install.')}
  <div class="faq" data-reveal>${FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
</div></section>
${closing}`);

const spec = (title, text, items, k) => `<section${k % 2 ? ' class="band"' : ''}><div class="wrap split" style="align-items:start">${head('', title, text).replace('<p class="eyebrow"></p>', '')}<ul class="spec" data-reveal>${items.map(([b, t]) => `<li><b>${b}</b> ${t}</li>`).join('')}</ul></div></section>`;
page('features', 'Features · Counterly', 'Billing, GST, udhaar, stock, returns, reports, logins and backup in one free Windows app.', hero('Features', 'What Counterly does, in full.', 'One app for the counter, the stock room and the month-end. All of it is free.') + [
  ['Billing', 'Fast enough for a queue.', [['Search or scan.', 'Name, SKU, HSN or barcode, with any USB scanner that types.'], ['Change anything on the line.', 'Quantity in decimals, rate, discount and GST rate, for this bill only.'], ['Every way people pay.', 'Cash with change, UPI with a QR code, card, bank transfer, udhaar and part payment.'], ['No overselling.', 'The bill will not save if the shelf does not have it.']]],
  ['GST', 'Set once, applied to every bill.', [['Three kinds of shop.', 'Regular, composition and not registered.'], ['Tax split for you.', 'CGST and SGST in your state, IGST for a buyer in another.'], ['Rates by date.', 'The 5%, 18% and 40% slabs from 22 September 2025; older bills keep their old rates.'], ['HSN checks.', '4 or 6 digits, depending on your turnover.'], ['GSTR-1 file.', "Made for the GST portal's offline tool. Check it there, or send it to your CA, before filing."], ['E-way bill file.', "For the portal's bulk upload."], ['Month lock.', 'After filing, stop changes to that month.']]],
  ['Customers and udhaar', 'Every rupee owed, by name.', [['A ledger for each customer.', 'Bills, payments and what is left.'], ['Part payments.', 'What is not paid goes to udhaar by itself.'], ['Payment reminders on WhatsApp.', soon]]],
  ['Stock and purchases', 'What you have and what it cost.', [['Automatic counts.', 'Sales, returns and purchases move stock for you.'], ['Low-stock alerts.', 'Set a level for each product.'], ['Suppliers.', 'Record purchases and what you owe, and send goods back with a debit note.'], ['Import from Excel.', 'Bring in your product list from a CSV file, with a preview first.']]],
  ['Returns and corrections', 'Fix mistakes without hiding them.', [['Credit notes.', 'Return some or all items, with their own number series.'], ['Udhaar first.', 'A return lowers what the customer owes before any money goes back.'], ['Cancel with a reason.', 'The number stays and the stock comes back.']]],
  ['Printing', 'The paper you already use.', [['A4, 80 mm and 58 mm.', 'Pick a usual size, and switch for any bill.'], ['Save as PDF.', 'For email or your files.'], ['Send on WhatsApp.', soon]]],
  ['Languages', 'Work in the language you like.', [['English, Hindi and Gujarati.', 'For the main screens.'], ['A separate choice for bills.', 'For example, Gujarati on screen and English on paper.']]],
  ['Staff', 'Let others bill, keep the rest private.', [['Owner and cashier logins.', 'Optional, with a PIN each.'], ['Cashiers bill and take payments.', 'Cost, profit, reports, returns and settings stay with the owner.'], ['An edit log.', 'Shows who did what. Entries cannot be edited in the app, and a check shows if the file was tampered with.']]],
  ['Backup', 'A copy every day, checked.', [['Automatic and encrypted.', 'The last 14 daily copies are kept, each read back to make sure it works.'], ['Copy to USB.', 'One click. Keep it away from the shop.'], ['Export everything.', 'All records as files Excel can open, whenever you want.']]],
].map(([t, d, items], k) => spec(t, d, items, k)).join('') + closing);

page('security', 'Security and data · Counterly', 'Where your shop records live, what goes online, and how backups are protected.', hero('Security and data', "Your shop's data stays on your shop's PC.", 'Counterly has no cloud account and no server holding your records.') + [
  ['Where your data lives', 'One database file on your PC, inside your Windows user folder.', [['The database.', '<code>%APPDATA%\\counterly-desktop</code>. The file itself is not encrypted, so protect the PC with a Windows password.'], ['Backups.', 'In the <code>backups</code> folder beside it. Each is encrypted with AES-256 and your recovery code.'], ['Your recovery code.', 'Only you have it. If you lose it, nobody can open your backups on another PC, including us.']]],
  ['What goes online', 'One thing: the version check.', [['When the app opens, and once a day after that,', 'it asks GitHub for the latest version number. It sends no shop data.'], ['Nothing else.', 'No analytics, no crash uploads. Errors are written to a log file on your PC, and you choose whether to share it.']]],
  ['How records are protected', 'Saved bills cannot be quietly changed.', [['Locked once saved.', 'A bill can be cancelled or have items returned, but not edited.'], ['All or nothing.', 'A bill, its stock and its payment save together, or not at all.'], ['Linked edit log.', 'Each entry carries a fingerprint of the one before, so a changed or removed entry shows up in the check.']]],
  ['Limits to know about', 'What Counterly does not protect against.', [['PINs are for staff, not thieves.', 'They keep cashiers out of owner screens. They do not encrypt the database.'], ['The installer is not code-signed yet.', 'Check its <a href="download.html#verify">fingerprint</a> before you run it.'], ['A backup on the same PC is not enough.', 'Copy one to a USB drive every week.']]],
].map(([t, d, items], k) => spec(t, d, items, k)).join('') + closing);

page('download', 'Download · Counterly', `Download Counterly ${VERSION} free for Windows 10 and 11. Install steps, file check and release notes.`, `
<section class="phero"><div class="glow g1" aria-hidden="true"></div><div class="wrap split">
  <div><p class="eyebrow">Download</p><h1>Counterly ${VERSION} for Windows</h1><p class="s20 muted">Free to use in your business. No account and no key.</p>
    <div class="cta"><a class="btn" href="${URL}">${i('down', 'down')}Download free</a><a class="btn ghost" href="#releases">What's new</a></div></div>
  <dl class="facts light s14"><dt>File</dt><dd>${FILE}</dd><dt>Size</dt><dd>${MB} MB</dd><dt>Released</dt><dd>${RELEASED}</dd><dt>Needs</dt><dd>Windows 10 or 11, 64-bit</dd><dt>SHA-256</dt><dd><code>${SHA}</code></dd></dl>
</div></section>
<section><div class="wrap">${head('Install', 'Three steps.')}
  <ol class="steps three" data-reveal>
    <li><span class="n">01</span><h3>Run the installer</h3><p>Open the file you downloaded and choose where to install.</p></li>
    <li><span class="n">02</span><h3>Allow it</h3><p>If you see "Windows protected your PC", click More info, then Run anyway. The installer is not code-signed yet.</p></li>
    <li><span class="n">03</span><h3>Set up your shop</h3><p>Follow the four short steps. Keep paper ready for your recovery code.</p></li>
  </ol></div></section>
<section class="band" id="verify"><div class="wrap split" style="align-items:start">${head('Check the file', "Make sure it's the real installer.", 'Compare the fingerprint of your file with the one on this page.')}
  <div class="prose" data-reveal><p>Open PowerShell and run:</p><pre><code>Get-FileHash "$env:USERPROFILE\\Downloads\\${FILE}"</code></pre><p>The hash must match exactly:</p><pre><code>${SHA}</code></pre><p class="muted">If it does not match, do not run the file. Download it again from this page.</p></div></div></section>
<section><div class="wrap split" style="align-items:start">${head('Updating', 'Install over the top. Keep everything.')}
  <ul class="spec" data-reveal><li><b>You will be told.</b> The app shows a message when a new version is out. It does not install anything by itself.</li><li><b>Close Counterly,</b> then run the new installer. Your records stay.</li><li><b>A copy is kept first.</b> If the new version changes how data is stored, the old file is copied before anything happens.</li></ul></div></section>
<section class="band" id="releases"><div class="wrap">${head('Release notes', "What's new.")}
  <ol class="releases"><li data-reveal><h3>Version ${VERSION} <span class="s14 when">${RELEASED}</span></h3><p class="muted" style="margin-top:8px">An important update for shops that give udhaar. Please install it.</p>
    <ul><li><b>Fixed: udhaar bills.</b> Money collected on account now settles the customer's oldest bills. In 2.0 those bills still showed as unpaid. Your existing bills are corrected when you update.</li><li><b>Fixed: supplier bills</b> now change to paid when you pay the supplier, and unpaid purchases need a supplier.</li><li><b>Fixed: profit</b> for composition and unregistered shops now counts the GST paid on purchases as cost.</li><li><b>Safer in a power cut.</b> Each bill is fully written to disk before it is confirmed.</li><li><b>Hindi and Gujarati</b> for the main screens and bills.</li><li><b>Debit notes</b> for goods sent back to a supplier.</li><li><b>Month lock</b> and an <b>e-way bill file</b>.</li></ul></li>
    <li data-reveal><h3>Version 2.0.0 <span class="s14 when">30 December 2026</span></h3><p class="muted" style="margin-top:8px">A new app, free, with no activation key.</p>
    <ul><li><b>First-time setup</b> in four steps.</li><li><b>GST status:</b> regular, composition or not registered, with the right bill for each.</li><li><b>Credit notes</b> for returned items.</li><li><b>UPI QR</b> on screen and on bills.</li><li><b>A4, 80 mm and 58 mm</b> printing, and PDF.</li><li><b>Udhaar, part payments and discounts.</b></li><li><b>GSTR-1 file</b> and product import from Excel.</li><li><b>Owner and cashier logins</b> with an edit log.</li><li><b>Encrypted daily backups</b> with one-click restore.</li><li><b>WhatsApp sending:</b> ${soon}</li></ul>
    <p class="muted" style="margin-top:16px">Moving from 1.0.7? Version 2.0 is a separate app and does not open 1.0.7 data. <a href="docs.html#old">See how to move your products</a>.</p></li></ol></div></section>`);

const DOCS = [
  ['start', 'Getting started', `<ol><li><a href="download.html">Download and install</a> Counterly, then open it.</li><li>Enter your shop name, address and state.</li><li>Choose your GST status. If you have a GSTIN, type it in; the state fills itself.</li><li>Pick your usual paper, add your UPI ID, and set the first bill number if you already made bills this year.</li><li>Write the recovery code on paper and keep it at home.</li></ol><p>You can change all of this later in <b>Settings</b>.</p>`],
  ['products', 'Add products', `<p>Open <b>Products</b> and click <b>Add New Product</b>. A name and prices are enough to start. Tick the box if your selling price already includes GST.</p><p>To add many at once, click <b>Import from Excel</b>:</p><ol><li>Save the sample file and open it in Excel.</li><li>Fill in your products. If you use barcodes, format that column as Text so Excel does not shorten them.</li><li>Choose File, Save As, <b>CSV UTF-8</b>.</li><li>Choose the file in Counterly. You see what will be added and any problems before anything is saved.</li></ol>`],
  ['billing', 'Make a bill', `<ol><li>Press <b>F2</b> from any screen.</li><li>Scan a barcode, or search and click <b>+ Add</b>.</li><li>Change the quantity. Open <b>Rate, discount and GST</b> on a line to change those.</li><li>Pick a customer if the bill is on udhaar or needs their GSTIN.</li><li>Choose how they pay. For UPI, let them scan the QR code and check that you received the money.</li><li>Click <b>Save bill</b>, or <b>Save and print</b>.</li></ol><p>A saved bill cannot be edited. Use a return or a cancellation instead.</p>`],
  ['returns', 'Returns and cancelled bills', `<p><b>Goods came back:</b> open <b>Sales</b> and click the return arrow on the bill. Enter how many came back and why. Counterly makes a credit note, takes the amount off udhaar first, and tells you how much to give back. Untick <b>Put the items back in stock</b> for damaged goods.</p><p><b>You are sending goods back to a supplier:</b> open the purchase in <b>Purchases</b>, click <b>Send items back to supplier</b> and save. Counterly makes a debit note and lowers your stock and what you owe.</p><p><b>The bill was a mistake:</b> click the cancel icon and give a reason. The number stays in your records and all stock comes back.</p>`],
  ['gst', 'GST and GSTR-1', `<div class="scroll"><table class="table s14"><thead><tr><th>Your shop</th><th>Your bills</th></tr></thead><tbody><tr><td>Regular GST</td><td>Tax invoice with CGST + SGST, or IGST for another state</td></tr><tr><td>Composition scheme</td><td>Bill of supply, no GST charged</td></tr><tr><td>Not registered</td><td>Plain bill, no GST</td></tr></tbody></table></div><p>For GSTR-1, open <b>Reports</b>, then <b>GST and GSTR-1</b>, pick the month and save the file. Open it in the GST portal's offline tool, or send it to your CA, and check it before filing.</p><div class="note"><p>Counterly does not file returns or make e-invoices (IRN). Ask your CA to confirm your bill format.</p></div>`],
  ['eway', 'E-way bill file and month lock', `<p><b>E-way bill:</b> open the bill in <b>Sales</b>, click <b>E-way bill file</b>, fill in the delivery details and save. Upload the file under Bulk Generation on the e-way bill portal, and check it there.</p><p><b>Month lock:</b> after you file a return, open <b>Reports</b>, then <b>GST and GSTR-1</b>, and lock that month. Bills in it can then not be added or cancelled. Returns still work and count in the current month.</p>`],
  ['language', 'Hindi and Gujarati', `<p>Open <b>Settings</b> and choose the <b>Screen language</b> and the <b>Language on bills</b>, then save.</p>`],
  ['logins', 'Owner and cashier logins', `<p>In <b>Settings</b>, add an owner name and PIN to turn logins on, then add each cashier. Use <b>Lock</b> at the bottom of the menu when you leave the counter.</p><p>Forgot the owner PIN? Click <b>Owner forgot the PIN</b> on the login screen and enter your recovery code.</p>`],
  ['backup', 'Backup and restore', `<p>Counterly makes an encrypted backup every day while it is open, and keeps the last 14. Once a week, open <b>Backup</b> and click <b>Save a copy to USB</b>.</p><p><b>On a new PC:</b> install Counterly, and on the first screen click <b>I already use Counterly: restore a backup</b>. Choose the file and enter your recovery code.</p><div class="note"><p>Without the recovery code, a backup cannot be opened on another PC. We cannot recover it for you.</p></div>`],
  ['whatsapp', 'WhatsApp', `<p>${soon} Sending bills and udhaar reminders from the app is planned. For now, click <b>Save PDF</b> on a bill and share the file yourself.</p>`],
  ['old', 'Moving from version 1.0.7', `<p>Version 2.0 is a new app and does not open 1.0.7 data. Both can be installed together.</p><ol><li>In 1.0.7, export your records to CSV.</li><li>Copy your products into the 2.0 sample file and import it.</li><li>During setup, set the first bill number so your numbers go on without a gap.</li><li>Keep 1.0.7 installed for as long as you need its old bills.</li></ol>`],
  ['trouble', 'Troubleshooting', `<h3>Windows will not open the installer</h3><p>Click <b>More info</b>, then <b>Run anyway</b>. First <a href="download.html#verify">check the file</a>.</p><h3>The scanner does not add products</h3><p>Click in the search box and scan again. The barcode saved on the product must match exactly.</p><h3>The receipt is cut off or has wide margins</h3><p>Choose the right paper on the bill (80 mm or 58 mm), and set the same size in the printer's Windows settings.</p><h3>"Counterly could not open your shop data"</h3><p>Nothing has been deleted. Restart the PC and try again. If it stays, <a href="contact.html">contact us</a> with the message you see.</p><h3>Something else went wrong</h3><p>In <b>Settings</b>, click <b>Open error log</b>. The file stays on your PC until you send it.</p>`],
];
page('docs', 'Guide · Counterly', 'How to set up Counterly, add products, make bills, take returns and restore a backup.', hero('Guide', 'How to use Counterly.', `Written for version ${VERSION}.`) + `<div class="wrap docs"><nav class="toc" aria-label="On this page"><h2>On this page</h2><ol>${DOCS.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ol></nav><article class="prose">${DOCS.map(([id, t, b]) => `<section id="${id}"><h2>${t}</h2>${b}</section>`).join('')}</article></div>`);

page('contact', 'Contact · Counterly', 'Get help with Counterly or report a problem.', hero('Contact', 'Need help?', 'The guide answers most questions. If it does not, write to us.') + `<section><div class="wrap"><div class="grid" style="margin-top:0">
  <article id="support"><span class="ico">${i('book')}</span><h3>Read the guide</h3><p>Setup, billing, returns, backup and common problems.</p><div class="cta" style="margin-top:20px"><a class="btn sm" href="docs.html">Open the guide</a></div></article>
  ${EMAIL ? `<article><span class="ico">${i('send')}</span><h3>Email us</h3><p>Tell us your version, what you were doing and the message you saw.</p><div class="cta" style="margin-top:20px"><a class="btn sm ghost" href="mailto:${EMAIL}">${EMAIL}</a></div></article>` : ''}
  <article><span class="ico">${i('help')}</span><h3>Report a problem</h3><p>Write it on GitHub (needs a free account). The page is public, so leave out customer names, GSTINs and your recovery code.</p><div class="cta" style="margin-top:20px"><a class="btn sm ghost" href="${ISSUES}">Report on GitHub</a></div></article>
  <article><span class="ico">${i('people')}</span><h3>WhatsApp ${soon}</h3><p>Chat support on WhatsApp is on its way.</p></article>
</div></div></section>`);

const legal = (name, title, desc, lead, parts) => page(name, `${title} · Counterly`, desc, hero(title, lead, `Last updated ${RELEASED}.`) + `<div class="wrap docs"><nav class="toc" aria-label="On this page"><h2>On this page</h2><ol>${parts.map(([t], k) => `<li><a href="#s${k + 1}">${t}</a></li>`).join('')}</ol></nav><article class="prose">${parts.map(([t, b], k) => `<section id="s${k + 1}"><h2>${t}</h2>${b}</section>`).join('')}</article></div>`);
legal('privacy', 'Privacy policy', 'What Counterly stores, where, and what goes online.', 'We do not receive your shop records.', [
  ['The app', '<p>Everything you enter (shop details, products, customers, bills, payments and logins) is stored on your own computer. We cannot see it.</p><p>The app has no analytics and does not send error reports.</p>'],
  ['The version check', '<p>When the app opens, and once a day while it stays open, it asks GitHub for the latest version number. GitHub receives your internet address, as any website does, and handles it under its own privacy policy. No shop data is sent.</p>'],
  ["Your customers' details", '<p>You decide what to record about your customers and are responsible for it, including keeping the PC and your backups safe.</p>'],
  ['This website', '<ul><li>We set no cookies and run no analytics.</li><li>Fonts load from Google Fonts, so Google receives your internet address.</li><li>The site is hosted by Vercel, which may keep standard server logs.</li><li>The installer downloads from GitHub.</li></ul>'],
  ['If you write to us', '<p>We use what you send only to answer you. Reports on GitHub are public. Ask us to delete an email conversation at any time.</p>'],
  ['Changes', '<p>If this policy changes, the date at the top changes with it.</p>'],
]);
legal('terms', 'Terms of use', 'The terms for using Counterly.', 'Simple terms for a free app.', [
  ['Using Counterly', `<p>Counterly ${VERSION} is free to install and use for your own business, on as many of your PCs as you like. You may not sell it, or share a changed copy as if it were the original.</p>`],
  ['Your data', '<p>Your records are yours and stay on your computer. You are responsible for backups, for your recovery code and for keeping the PC secure. We cannot recover lost data or a lost code.</p>'],
  ['Tax and law', '<p>Counterly helps you make bills and reports from what you enter. It does not give tax advice, file returns, or make e-invoices. You are responsible for your bills and returns. Ask your CA to check your bill format and your GSTR-1 file.</p>'],
  ['No warranty', '<p>Counterly is given free and "as is". As far as the law allows, we give no warranty and are not liable for lost profit, lost data or other loss from using it. Nothing here removes rights the law gives you.</p>'],
  ['Changes', '<p>Later versions may have different terms or paid features. The version you already have stays under the terms it came with.</p>'],
]);
page('404', 'Page not found · Counterly', 'This page does not exist.', hero('404', 'This page does not exist.', 'It may have moved. <a href="index.html">Go to the home page</a>, or <a href="download.html">download Counterly</a>.'));
console.log(FILE, MB + ' MB', SHA);
