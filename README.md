## JAMstack link page

Static, fast link hub built with Astro. Square thumbnails act as buttons for each link.

### Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:4321`.

### Customize links

Edit `src/data/links.ts`:

- **title**: label shown on the card
- **href**: destination URL
- **imageSrc**: square image in `public/` (or any URL)
- **badge / description**: optional

### Build

```bash
npm run build
npm run preview
```

