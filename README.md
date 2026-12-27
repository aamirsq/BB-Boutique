# BB Boutique

An elegant, mobile-friendly women’s fashion boutique showcase inspired by Pakistani and Indian styles. Customers browse collections (shalwar kameez, designer suits, kurtis, sarees, lehengas, dupattas, and bags) and connect directly through WhatsApp or Facebook. There is no online selling, checkout, payment processing, login, or secret keys in the browser.

> **Important before publishing:** The included products are clearly labeled **demo examples** with no online selling or prices. Contact links (WhatsApp and Facebook) and the info line (location, hours, delivery, and damage policy) use placeholders until you enter your own details.

---

## Project Folder Structure

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml        # Automatic GitHub Pages build & deploy workflow
├── public/
│   └── images/               # Drop your own product photos here
├── src/
│   ├── assets/
│   │   └── images/           # Built-in demo fashion photography
│   ├── components/           # Header, Footer, ProductCard, BoutiqueImage, Modal, SocialLinks
│   ├── config/
│   │   └── siteConfig.ts     # ← Edit boutique name, welcome copy, WhatsApp & social links here
│   ├── data/
│   │   └── products.ts       # ← Edit, add, or remove products here
│   ├── pages/                # Home, Shop, Product Detail, About, Contact
│   ├── types/
│   │   └── boutique.ts       # Shared TypeScript definitions
│   ├── utils/
│   │   ├── boutique.ts       # Filtering, pricing, WhatsApp message, and URL helpers
│   │   └── boutique.test.ts  # Unit tests for core boutique logic
│   ├── App.tsx               # Routing and page layout
│   ├── index.css             # Fonts, color palette, and global styling
│   └── main.tsx              # App entry point
├── index.html                # HTML title and metadata
├── vite.config.ts            # Vite config with GitHub Pages base-path support
└── package.json              # Scripts and dependencies
```

---

## 1. Change Your Boutique Name & Contact Links

Open **`src/config/siteConfig.ts`** and edit the fields you need:

- **`brandName`**: Changes “BB Boutique” everywhere in the header, footer, about/contact copy, and WhatsApp inquiry messages.
  *(Also update `<title>` and `<meta property="og:title">` in `index.html` so browser tabs and link previews match.)*
- **`tagline`**, **`heroEyebrow`**, **`heroHeadline`**, **`heroSubheadline`**: Customize the home page welcome message.
- **`heroImage`**: Replace with your own photo path (for example, `'images/my-banner.jpg'` after placing it in `public/images/`).
- **`lookbook`**, **`craftsmanship.image`**, and **`about.image`**: Every predesigned editorial image on the Home and About pages is listed in `src/config/siteConfig.ts` so you can swap any of them with your own photos in `public/images/` (or an `https://` URL) without editing layout code.
- **`whatsappNumber`**: Enter your international number using **digits only** (no `+`, spaces, or dashes).
  - Example: `'447700900123'` or `'15551234567'` or `'923001234567'`.
  - While empty (`''`), inquiry buttons open a preview modal with a copyable message instead of a broken WhatsApp link.
- **`facebookUrl`**: Paste your public Facebook page URL (e.g., `'https://www.facebook.com/yourpage'`).
- **`instagramUrl`**: Paste your public Instagram profile URL (e.g., `'https://www.instagram.com/yourhandle'`).
- **`emailPlaceholder`**, **`locationNote`**, **`hoursNote`**, **`contact.deliveryPolicyNote`**, **`contact.returnsPolicyNote`**: Replace with your real boutique info.
- **`showDemoNotice`**: Set to `false` once you have replaced all sample demo entries.

> **Security reminder:** Never put passwords, private tokens, or API keys in `siteConfig.ts` or any file in a public GitHub repository.

---

## 2. How to Manage Products & Images

All products live in **`src/data/products.ts`**. Your own photos go in **`public/images/`**.

### Add a New Product

1. Upload your photo(s) into `public/images/` (e.g. `public/images/maroon-kurti-front.jpg`).
   Use lowercase letters, numbers, and hyphens—avoid spaces.
2. Open `src/data/products.ts`.
3. Copy one existing item inside `export const products: Product[] = [ ... ]` and paste it inside the array (separated by a comma).
4. Update the fields:

```ts
{
  id: 'maroon-embroidered-kurti',          // Unique URL-friendly ID
  name: 'Maroon Embroidered Kurti',        // Product title
  category: 'designer-suits',              // One of: shalwar-kameez, designer-suits, kurtis, sarees, lehengas, dupattas, bags
  description: 'Describe fabric, fit, and occasion details here.',
  fabricOrDetail: 'Optional short fabric note.',
  // Optional price — omit both lines to show "Contact for price"
  price: 85,
  currency: 'USD',
  // Optional sizes & colors
  sizes: ['S', 'M', 'L'],
  colors: ['Maroon'],
  // One or more images (first image is the cover photo)
  images: [
    'images/maroon-kurti-front.jpg',
    'images/maroon-kurti-detail.jpg',
  ],
  availability: 'in-stock',                // 'in-stock', 'made-to-order', or 'sold-out'
  featured: true,                          // Show on the Home page (up to 6)
  isDemo: false,                           // Remove demo label
}
```

### Replace an Image

- Put the new photo file in `public/images/` (either overwrite the old filename or choose a new name).
- Update the path in the product’s `images: [...]` list inside `src/data/products.ts`.
- You can also use a direct `https://` image URL if your photos are hosted elsewhere.
- If an image path is empty or fails to load, the website automatically shows a clean archway placeholder instead of a broken image icon.

### Update Details or Price

- Find the product by its `name` or `id` in `src/data/products.ts` and edit any field.
- To show **"Contact for price"**, simply remove or comment out the `price` line.

### Mark an Item Sold Out

- Change `availability: 'in-stock'` to:
  ```ts
  availability: 'sold-out',
  ```
- The card stays visible (unless a shopper filters to “Available only”) and its button updates to **“Ask about restock”**.

### Remove a Product

- Delete the item’s entire `{ ... },` block from `src/data/products.ts`.
- Optionally delete its unused image file from `public/images/`.

### How Updates Appear on the Live Website

Because this site is hosted on **GitHub Pages**, saving edits locally does not change the live site until they are saved to your GitHub repository’s `main` branch. Every time you commit and push changes to `main` (either directly in GitHub’s web editor or via Git), the workflow in `.github/workflows/deploy.yml` automatically rebuilds and publishes the updated boutique within 1–2 minutes.

---

## 3. Preview Locally & Run Tests

If you have Node.js (v20 or newer) installed on your computer:

```bash
npm install       # Install dependencies once
npm run dev       # Start local preview server (http://localhost:5173 or port 3000)
npx tsx --test src/utils/boutique.test.ts   # Run unit tests
npm run build     # Create production build in dist/
```

---

## 4. Publish to GitHub Pages

### Option A: Using GitHub’s Website + Local Git

1. **Create a new repository** on [GitHub](https://github.com/new) under your **`https://github.com/gbatool`** account:
   - Choose **`bb`** as the repository name. Under **`gbatool`**, this publishes to **`https://gbatool.github.io/bb/`**.
   - *(Note: GitHub Pages always matches the account/organization name. To get **`https://geebatool.github.io/bb/`**, the GitHub username or organization itself would need to be named **`geebatool`** with a repo named **`bb`**.)*
   - Set visibility to **Public** (required for free GitHub Pages).
   - Do **not** initialize it with a README if you are pushing these files directly.
2. **Push the project code** from your project folder:
   ```bash
   git init
   git add .
   git commit -m "Initial BB Boutique website"
   git branch -M main
   git remote add origin https://github.com/gbatool/bb.git
   git push -u origin main
   ```
3. **Enable GitHub Pages**:
   - Open your repository on GitHub.
   - Go to **Settings → Pages**.
   - Under **Build and deployment → Source**, choose **GitHub Actions**.
4. **Confirm deployment**:
   - Click the **Actions** tab in your repository.
   - Wait for the **Deploy to GitHub Pages** workflow to show a green checkmark.
   - Your live website URL will appear under **Settings → Pages** and inside the `deploy` job summary:
     ```text
     https://<your-username>.github.io/<your-repo-name>/
     ```
   - Product links shared on WhatsApp use hash URLs (such as `/#/product/garnet-banarasi-zari-saree`), so direct product links always open cleanly on GitHub Pages without 404 errors.

### How the Subpath Base URL Works

The workflow in `.github/workflows/deploy.yml` automatically sets:

```yaml
VITE_BASE_PATH: /${{ github.event.repository.name }}/
```

If you ever use a custom domain (at the root `/`), change that line to `VITE_BASE_PATH: /`.
