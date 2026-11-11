# Deploy and rebuild guide

The website is plain HTML/CSS. There is no build step. **The `site/` folder IS the website.**

Chain: Google Drive folder (master copy) -> GitHub repository -> Cloudflare Pages -> lindengrovellc.com

## A. Preview on your computer
Double-click `site/index.html`. (Fonts need internet; everything else works offline.)

## B. Put the project on GitHub (one time)
1. On github.com, create a new repository (e.g. `lindengrovellc-site`). Private is fine.
2. Upload the contents of this folder (or use GitHub Desktop). At minimum the repo must contain the `site/` folder.
3. After each edit, copy changed files into the repo and commit. Cloudflare redeploys automatically.

## C. Host on Cloudflare Pages (free for static sites)
1. Create a free Cloudflare account and go to Workers & Pages -> create -> Pages -> connect to Git.
2. Pick the repository. Build settings: Framework preset **None**; build command **leave empty**; build output directory **site**.
3. Deploy. You get a `*.pages.dev` address to check the site works before touching the domain.
Cloudflare's free plan: 500 builds/month, unlimited bandwidth for static files (checked 2026-10-27 in Cloudflare docs; confirm current limits when you sign up). Menu names may change, so follow the on-screen wording.

## D. Connect lindengrovellc.com
Your domain moved from Google Domains to Squarespace Domains. Manage DNS at: Squarespace account -> Domains -> lindengrovellc.com -> DNS settings -> Custom records.
1. In the Pages project, open the **Custom domains** tab and add `lindengrovellc.com` (and `www.lindengrovellc.com`).
2. Easiest route per Cloudflare: change the domain's **nameservers** to the two Cloudflare gives you (add the domain to Cloudflare first). Squarespace keeps the registration; Cloudflare then runs DNS.
3. Alternative: keep Squarespace DNS and add the CNAME record Cloudflare shows. Remove any old conflicting records for the same name first (e.g. leftover Squarespace/Google defaults).
4. Wait for DNS to update (can take minutes to hours). HTTPS is automatic.
Before moving nameservers, write down any existing DNS records (especially MX records if you use email on this domain) and recreate them in Cloudflare so email keeps working.

## E. Email
`mattsiple@lindengrovellc.com` is shown on the site. Make sure that mailbox or a forward exists, or visitors' messages will bounce.

## F. Rebuild from scratch (disaster recovery)
1. Create a repo and upload this folder's `site/` contents.
2. Cloudflare Pages -> connect repo, output directory `site`.
3. Re-add the custom domain (section D).
Everything else (logo, colors, text) is in this folder: `assets/`, `brand/`, `content/`.

## G. Keep OUT of these files
Passwords, recovery codes, registrar/hosting logins -> password manager.

## I. Contact form setup (Web3Forms)
The form posts to Web3Forms, which emails each message to you.
1. Go to web3forms.com, enter the inbox that should receive messages, and get your **access key** by email.
2. The key is already set in `site/index.html` (hidden `access_key` field). To change it, replace the value there. The key is designed to be public; it only allows sending to your registered address.
3. After any edit, commit and push. Cloudflare redeploys. Send a test message from the live site.
Spam: a hidden honeypot field (`botcheck`) is included. If spam appears, enable captcha in the Web3Forms dashboard.
Privacy: messages pass through Web3Forms. Consider adding a short privacy note to the site.

## H. Not done yet (optional)
- Confirm the mailbox/forward for the contact email.
- Privacy policy added 2026-11-11 (site/privacy.html). Update it if you add analytics, cookies or new form providers.
- Add `sitemap.xml`/`robots.txt` if you want; not required for one page.
- After the site is live, test the share preview (social-share.jpg) by pasting the URL into LinkedIn.
