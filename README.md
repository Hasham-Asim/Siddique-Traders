# Siddique Traders — Corporate & Leadership Website

A modern, responsive, multi-section website for **Siddique Traders**, built with clean, zero-dependency HTML5, CSS3, and modular JavaScript so it opens instantly in any browser and deploys effortlessly to Vercel or Netlify.

## Folder Structure

```text
Siddique-Traders/
├── index.html                          # Main semantic HTML page (SEO + Open Graph + sections)
├── README.md                           # Local setup, content editing & deployment guide
├── data/
│   └── content.js                      # Single-file content config (names, bios, services, contact)
└── assets/
    ├── css/
    │   └── styles.css                  # Responsive navy & gold theme + light/dark mode
    ├── js/
    │   └── main.js                     # Hydrates content, profile modals, lightbox, form & theme
    └── images/
        ├── logo-mark.svg               # Company crest placeholder (header & footer)
        ├── favicon.svg                 # Browser tab icon
        ├── hero-corporate.jpg          # Hero corporate headquarters visual
        ├── about-heritage.jpg          # About section boardroom/engineering visual
        ├── gallery-logistics.jpg       # Gallery logistics terminal visual
        ├── gallery-warehouse.jpg       # Gallery warehouse & QA visual
        └── team/
            ├── founder-muhammad-siddique.svg
            ├── ceo-asim-siddique.svg
            ├── director-sumbul-asim.svg
            ├── director-hasham-asim.svg
            └── director-roushan-asim.svg
```

## How to Edit Content & Photos

All copy, bios, service cards, contact details, and image paths live in **[`data/content.js`](data/content.js)**:

1. **Company Name, Logo & Hero Intro**: Update `company` and `hero.intro` (for your exact business type and city in Pakistan).
2. **Leadership Bios & Photos**:
   - Place real photos inside `assets/images/team/` (for example `asim-siddique.jpg`).
   - Update the matching `photo` path in `leadership.founder`, `leadership.ceo`, or `leadership.directors`.
   - Update `shortBio`, `fullBio`, `quote`, `linkedin`, and `email` for each leader.
3. **Services & Gallery**: Edit `services.items` and `gallery.items` to match your products and projects.
4. **Contact, Map & WhatsApp**:
   - Update `contact.address`, `contact.phone`, `contact.email`, and `contact.hours`.
   - To embed a live Google Map, paste a Google Maps Embed `src` URL into `contact.mapEmbedUrl`.
   - To enable live contact form emails on a static host, create a free endpoint on [Formspree](https://formspree.io/) or [Web3Forms](https://web3forms.com/) and paste the URL into `contact.formEndpoint`.
   - Update `whatsapp.phoneNumber` (digits only with country code, e.g. `923001234567`).

## Running Locally

Because the site uses vanilla HTML, CSS, and JavaScript with no build tools required:

- **Option 1 (Quickest):** Double-click `index.html` to open it directly in Chrome, Edge, or Safari.
- **Option 2 (VS Code Live Server):** Open the folder in VS Code and click **Go Live** (Live Server extension).
- **Option 3 (Local HTTP Server):** If you have Node.js or Python installed:
  ```bash
  npx serve .
  # or
  python -m http.server 8080
  ```

## Deploying to Vercel or Netlify

### Deploy to Netlify
1. **Drag & Drop:** Go to [app.netlify.com](https://app.netlify.com/), open **Sites**, and drag the `Siddique-Traders` folder into the upload area.
2. **Git Deploy:** Push this repository to GitHub, connect it in Netlify, leave **Build command** blank, and set **Publish directory** to `.` (or leave default).

### Deploy to Vercel
1. Push this repository to GitHub (or install Vercel CLI and run `vercel` inside the project folder).
2. In the Vercel dashboard, import the repository, select **Other** as Framework Preset, leave **Build Command** empty, and set **Output Directory** to `.`.
3. Click **Deploy**.
