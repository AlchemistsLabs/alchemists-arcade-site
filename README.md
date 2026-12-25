# Alchemists Arcade — website

Independent static website for the current community beta. No Discord bot source, API keys, tokens, server IDs, runtime data, or production updater files are included. No build step, backend, external runtime scripts or dependencies are required. The hero is an illustrative, interactive preview, not a Discord screenshot or live service status. Public invite and final legal policy links are deliberately withheld.

## Preview
Open index.html in your browser. The command catalog, category filters, copy controls, FAQ and feature preview work entirely client-side. To test with HTTP, run `python -m http.server 8080` from this folder, then open http://localhost:8080.

## Deploy on GitHub Pages
1. In GitHub create a new **public** repository under AlchemistsLabs, for example `alchemists-arcade-site`. Keep the actual `alchemists-arcade` bot repository private.
2. Upload the contents of this folder to the new repository's main branch: index.html, style.css, app.js, release-notice.html, assets/, .nojekyll and this README if desired.
3. In the new website repository, open Settings → Pages → Build and deployment → Source: Deploy from a branch → main → /(root) → Save.
4. Wait for the Pages deployment to finish and open the URL GitHub reports. The site is now public; review it before sharing.

If uploading by browser does not include .nojekyll, create an empty file with that name at the repository root or use Git. Do not copy anything from the live Discord-Bot folder. Do not create a deployment tag or change production repository visibility.

The intended URL, if using the suggested repository name and standard GitHub Pages settings, is https://alchemistslabs.github.io/alchemists-arcade-site/ . It is not live until Pages is enabled.

## Maintenance
- Command catalog: app.js, verified against the Beta 11 slash definitions.
- Release/version and roadmap text: index.html.
- Review release-notice.html; it is a status notice, not final privacy or terms documentation.
- Add clean, authorized real product screenshots in a later update. The current website uses the approved original branding only.
- Public invite, App Directory link, privacy/terms, operator contact and production status are pending.
- No analytics, backend, payment forms or tracking scripts are added; the host and linked services may separately process data.
