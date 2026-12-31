# Deploy on GitHub Pages

1. Create a public GitHub repository (for example `systemcraft`). Extract the source project and open it in a terminal.
2. Use Node.js 22+, `npm install`, `npm run test:core`, `npm run build` and `npm start` locally. Commit the generated `package-lock.json` once installation works.
3. Push the project (not node_modules or .next) to the main branch.
4. Repository Settings → Pages → Build and deployment → Source → GitHub Actions.
5. Open Actions and run **Deploy SystemCraft to GitHub Pages** (or push to main). The included workflow builds `out/` and deploys that artifact. Check the workflow logs for build problems before publishing.

```bash
git init
git add .
git commit -m "Add SystemCraft visual references"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/systemcraft.git
git push -u origin main
```

The default project URL is `https://YOUR_USERNAME.github.io/systemcraft/`. The workflow uses `actions/configure-pages` outputs to set the Next.js base path and site origin at build time. For local root deployment or Amplify, leave `NEXT_PUBLIC_BASE_PATH` unset. For a manual project-site build, set `NEXT_PUBLIC_BASE_PATH=/systemcraft` and `NEXT_PUBLIC_SITE_URL=https://YOUR_USERNAME.github.io` before `npm run build`.

## Custom domain

In repository Settings → Pages → Custom domain, enter a dedicated subdomain (e.g. `systemdesign.skdevhub.com`). Add a CNAME record at your DNS provider from `systemdesign` to `YOUR_USERNAME.github.io`, not to the repository URL. Wait for verification and enable Enforce HTTPS when available. Re-run the workflow after setting the domain so configure-pages reports the correct base path (empty for a custom-domain root). Domain registration is separate from free public Pages hosting. Do not overwrite your existing DSA subdomain record.

## Notes

- Next.js static export: `output: 'export'`, `trailingSlash: true`, `images.unoptimized: true`.
- PWA manifest paths are relative, and service worker registration/precache URLs include the base path. A synthetic export fixture was checked at `/systemcraft/`; real offline testing is still pending.
- Local saved diagrams and reports are browser/origin-specific. Changing domains does not migrate LocalStorage; export any important diagrams and reports first.
- No server is required after build. No deployment has been performed by this chat.

Official references: https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages and https://nextjs.org/docs/app/guides/static-exports
