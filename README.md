# FlowFoundry — product site

Static marketing site for the FlowFoundry WhatsApp appointment kit for n8n.
Live at https://flowfoundry.maemetrics.com/ (Cloudflare Pages project `flowfoundry`).

Checkout runs on Polar (retail and agency licences). Do not change pricing or
checkout URLs here without updating the product record.

Deploy: copy `index.html`, `legal.html` and `assets/` to a clean directory, then
`npx wrangler@latest pages deploy . --project-name flowfoundry --branch main`.
