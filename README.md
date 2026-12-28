# Samridh S Shetty | Portfolio

My personal portfolio: a minimal black and white site with my projects, experience, journey and certifications.

**Live site:** [samxshetty.com](https://samxshetty.com)

![Home page of the portfolio](public/images/og-preview.jpg)

## Features

- Loading screen with a different quote each time, replayed when moving around the site
- Home page with a drop-down menu that highlights the current section
- Projects page with a large carousel showing details, tech stack and links
- Certifications page and a custom 404 page
- Contact form that opens the visitor's email app with the message filled in
- Layout for phones, tablets and large screens
- Animations are reduced for visitors who ask their device for less motion
- Page titles, sitemap and link preview image for search and sharing

## Tech stack

- [Next.js](https://nextjs.org) (App Router) and [React](https://react.dev)
- TypeScript
- Plain CSS, with no UI or animation libraries
- Hosted on [Vercel](https://vercel.com)

## Run it locally

You need [Node.js](https://nodejs.org) 20.9 or newer.

```bash
git clone https://github.com/samxshetty/portfolio-site.git
cd portfolio-site
npm install
npm run dev
```

Then open [localhost:3000](http://localhost:3000).

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the site for editing, with live updates |
| `npm run build` | Builds the final version and checks for errors |
| `npm run start` | Runs the final version after a build |

### Contact form

The form is hidden until an email address is set. Copy `.env.example` to `.env.local` and add yours:

```
NEXT_PUBLIC_CONTACT_EMAIL=you@example.com
```

This address is visible on the site. For the live site, add the same variable in Vercel under **Settings > Environment Variables**, then redeploy.

## Update the content

| To change | Edit |
| --- | --- |
| Quotes, projects, experience, journey, certifications, links | `content/site.ts` |
| Headline and About paragraph | `app/page.tsx` |
| Colours, spacing and animations | `app/globals.css` |
| Resume | Replace `public/resume.pdf` |
| Project screenshots (1440 x 900) | `public/images/projects/` |
| Tech stack logos | `public/icons/`, then `techLogos` in `content/site.ts` |

Add `onHome: true` to a project or certification to show it on the home page too. Projects on the home page need a screenshot.

## Folder structure

```
app/                  Pages, styles and sitemap
  page.tsx            Home
  projects/           Projects page
  certifications/     Certifications page
  not-found.tsx       404 page
components/           Menu, loading screen, carousel, contact form
content/site.ts       Site content
public/               Resume, images and icons
```

## Deployment

Vercel deploys the site automatically. Pushing to `main` updates [samxshetty.com](https://samxshetty.com), and other branches get their own preview link.

## Contact

[LinkedIn](https://www.linkedin.com/in/samridhxshetty) · [GitHub](https://github.com/samxshetty)
