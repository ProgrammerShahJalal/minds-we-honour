# Minds We Honour

A one-page landing site for Minds We Honour, a small series of relaxed one-to-one video conversations hosted by Md Shah Jalal.

Built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Run locally

```bash
pnpm install
pnpm dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Project structure

```text
app/            layout.tsx, page.tsx, globals.css, sitemap.ts, robots.ts
components/     one file per section, plus GuestCard and Photo
data/           guests.ts, site.ts
lib/            images.ts
public/
  host/         host photo goes here
  guests/       guest photos go here
  og-image.png  social sharing image
```

## Add photos

Adding a photo file is enough. No code changes are needed.

- Host photo: place one file in `public/host/` named `md-shah-jalal.jpg` (also supports `.jpeg`, `.png`, or `.webp`)
- Guest photo: place one file in `public/guests/` named after the guest slug, for example `public/guests/marcel-comeau.jpg`

If a photo file is missing, the site shows a clean initials placeholder instead of a broken image.

## Add or update a guest

Edit `data/guests.ts`.

Each guest uses this shape:

- `slug`: used for the photo file name (for example `marcel-comeau`)
- `name`
- `role`
- `company`
- `location`
- `localTime`
- `intro`
- `date`
- `time`
- `duration`
- `format`
- `status`: `"Upcoming"`, `"Recorded"`, or `"Published"`
- `topics`: list of topic strings
- `clipUrl` (optional): add only when a clip is ready to share
- `link` (optional): add only after the guest approves

The "Upcoming Conversation" section shows the first guest with status `"Upcoming"`. If there is no upcoming guest, that section is hidden automatically.

The "Watch clip" and "Website / LinkedIn" buttons on guest cards appear only when `clipUrl` or `link` is set.

## Replace the social image

Replace `public/og-image.png` with your own image using the same file name.

Recommended size: 1200 x 630 pixels.

## Deploy on Vercel

1. Push this project to GitHub.
2. In Vercel, import the GitHub repository.
3. Keep the default Next.js settings.
4. Deploy.

No extra configuration, backend, or environment secrets are required.

If you add photos later, commit the image files and push to GitHub. Vercel will deploy the update.
