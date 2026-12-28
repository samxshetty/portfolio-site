# samxshetty.com

Portfolio site built with Next.js.

    npm install
    npm run dev

- All text, projects and links: `content/site.ts`
- Project screenshots: `public/images/projects`
- Resume: replace `public/resume.pdf`

## Contact email

The email form appears only when `NEXT_PUBLIC_CONTACT_EMAIL` is set. Copy
`.env.example` to `.env.local` for local use, and add the same variable in
Vercel under Settings > Environment Variables, then redeploy.
