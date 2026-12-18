# Marlowby — Hosting Plan

The site is static (HTML, CSS, JS, no build step, no backend), so hosting is cheap and simple.

## Key deadline and rules (from the 2026-27 guide; confirm in the official BPA guideline)
- Site must be **live on April 1, 2027** and the PDF submission (link + Works Cited + release forms + AI form) uploaded to upload.bpa.org by **11:59 p.m. ET**. Regional/state deadlines may be earlier.
- Nothing can be changed after submission, so freeze a release tag before submitting.
- No internet is provided at NLC, so the presentation copy must run **offline** from the laptop. This site has no external dependencies, so `python3 -m http.server` or just opening `index.html` works.

## Step 0: Local hosting (done)
```bash
cd "/Users/deenasaeed/Desktop/bpa website demo"
python3 -m http.server 8080 --bind 127.0.0.1
# open http://127.0.0.1:8080
```

## Step 1: Put the code in Git
1. `git init`, add a `.gitignore` (`.DS_Store`, `.claude/`).
2. Push to a private GitHub repo shared with every teammate.
3. Work on branches, merge by pull request, tag the final build `v1.0-submission`.

## Step 2: Choose a host

| Option | Cost | Effort | Notes |
|---|---|---|---|
| **GitHub Pages** (recommended to start) | Free | Lowest | Push to `main`, enable Pages. HTTPS included. |
| **Cloudflare Pages / Netlify** | Free | Low | Preview URL for every branch; easy custom domain. |
| **VPS (DigitalOcean, Linode, AWS Lightsail)** | ~$5/mo | Medium | Full control; judges may like seeing a real server setup. |

Recommendation: **GitHub Pages or Cloudflare Pages for the submission link**, since they are free and very reliable. Use the VPS path only if the team wants server experience.

## Step 3A: GitHub Pages (about 10 minutes)
1. Repo → Settings → Pages → Source: `main` branch, `/ (root)`.
2. Wait for the green deploy; the site appears at `https://<user>.github.io/<repo>/`.
3. Check every link and image still works under the `/<repo>/` sub-path (this site uses relative paths, so it will).

## Step 3B: VPS with nginx (about 1 hour)
1. Create an Ubuntu 24.04 server; add an SSH key; disable password login.
2. Basic hardening: `ufw allow OpenSSH`, `ufw allow 'Nginx Full'`, `ufw enable`; install `unattended-upgrades`.
3. `sudo apt install nginx`; copy the site to `/var/www/marlowby` (`rsync -avz --delete ./ user@SERVER:/var/www/marlowby/`).
4. nginx server block:
   ```
   server {
     server_name marlowby.example.com;
     root /var/www/marlowby;
     index index.html;
     location / { try_files $uri $uri/ =404; }
     location ~* \.(css|js|png|jpg|svg|woff2)$ { expires 7d; add_header Cache-Control "public"; }
   }
   ```
5. `sudo nginx -t && sudo systemctl reload nginx`.
6. HTTPS: `sudo apt install certbot python3-certbot-nginx && sudo certbot --nginx -d marlowby.example.com`.

## Step 4: Domain (optional)
- Buy a domain (~$12/yr) or use the free host URL. A free URL is fine for judging.
- Point an `A` record at the VPS IP, or a `CNAME` at the Pages host; allow up to an hour for DNS.

## Step 5: Pre-submission checklist
- [ ] Live URL opens in Chrome, Safari, Firefox, Edge; tested on phone and tablet.
- [ ] HTML and CSS pass the W3C validators; spelling checked.
- [ ] Lighthouse accessibility and performance scores reviewed.
- [ ] All images, fonts and code samples cited on the Works Cited page (including AI use on the AI Usage form).
- [ ] Release forms signed for anyone whose image or work appears.
- [ ] Offline copy tested on the presentation laptop with Wi-Fi off.
- [ ] Submission PDF contains a clickable link, named per the guideline with the team ID.
- [ ] Hosting kept alive past April 1, 2027 (and through nationals).

## Step 6: Ongoing deploys
- GitHub/Cloudflare: merge to `main` and it deploys automatically.
- VPS: re-run the `rsync` line, or add a GitHub Actions workflow that does it over SSH with a deploy key.
- Rollback: redeploy the previous git tag.

## Open items
- The official Marlowby brief was not available to read; only a third-party summary. Re-check required pages and features against the BPA "Judged Event Topics" document before finalizing, then adjust this site.
