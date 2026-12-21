# MK Digital Studio

## GitHub Pages deployment

The site builds with Vite and deploys from the `main` branch through the
`Deploy to GitHub Pages` workflow.

## Project inquiry form

The static site sends inquiries through Formspree; it does not store inquiry
details in the visitor's browser. To enable submissions:

1. Create a Formspree form and configure its recipient email.
2. In the repository's **Settings → Secrets and variables → Actions → Variables**,
   add a repository variable named `FORMSPREE_ENDPOINT` with the public form URL
   (for example, `https://formspree.io/f/your-form-id`).
3. Run the deployment workflow again so the endpoint is included in the build.

The endpoint is public and is not an API key. Never put private credentials in
`VITE_*` variables or the client bundle. Until the endpoint is configured, the
form reports that it is unavailable and offers email and WhatsApp alternatives.
