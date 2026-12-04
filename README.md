# Personal academic website — Hugo + GitHub Pages

A custom, dependency-light academic website starter for a particle-physics researcher.

## Features
- Hugo static-site generator
- Responsive academic layout with dark navy / warm accent palette
- About, Research, Publications, CV, and Contacts sections
- Markdown content separated from templates and styling
- GitHub Actions deployment to GitHub Pages on every push to `main`
- No external theme or JavaScript framework required

## 1. Personalize the site

Edit these files first:

1. `hugo.toml`
   - Replace `YOUR-GITHUB-USERNAME` in `baseURL`.
   - Set your name, role, institution, location and social links under `[params]`.
   - To use a real portrait, add it under `static/images/` and set `profileImage` to its URL.
2. `content/about.md`
   - Review and update the biography as your role and research evolve.
3. `content/research/_index.md`
   - Adapt the research description and topics to your actual work.
4. `content/publications/_index.md`
   - Add your papers and links.
5. `content/cv/_index.md`
   - Update the CV details and PDF link when replacing the supplied CV.
6. `content/contacts/_index.md`
   - Add your public contact details.

The research topics currently listed (PADME, detector R&D, dark-sector searches and X17) are starter text based on the project context; keep only what accurately describes your work.

## 2. Create the GitHub repository

Create a **public** repository named exactly:

`YOUR-GITHUB-USERNAME.github.io`

For a user site, the repository name must match this pattern. Do not create a repository named `personal-site` unless you intentionally want a project-site URL.

## 3. Install the tools locally (Windows)

Install:
- Git: https://git-scm.com/download/win
- Hugo: https://gohugo.io/installation/

Open PowerShell and check:

```powershell
git --version
hugo version
```

## 4. Preview locally

From this project folder:

```powershell
hugo server
```

Open the local address printed by Hugo (normally `http://localhost:1313/`). Changes to Markdown and CSS are reloaded automatically.

Build a production version:

```powershell
hugo --minify
```

The generated website is placed in `public/`. That folder is intentionally excluded from Git; GitHub Actions builds it for deployment.

## 5. Publish to GitHub

In PowerShell, from this project folder:

```powershell
git init
git add .
git commit -m "Initial personal website"
git branch -M main
git remote add origin https://github.com/YOUR-GITHUB-USERNAME/YOUR-GITHUB-USERNAME.github.io.git
git push -u origin main
```

Replace both occurrences of `YOUR-GITHUB-USERNAME`.

Then on GitHub:
1. Open the repository → **Settings** → **Pages**.
2. Under **Build and deployment** → **Source**, select **GitHub Actions**.
3. Open the **Actions** tab and wait for `Deploy Hugo site` to finish.
4. Your site will be at `https://YOUR-GITHUB-USERNAME.github.io/`.

Subsequent commits pushed to `main` will deploy automatically.

## 6. Update your portrait and CV

The homepage currently uses a portrait placeholder at `static/images/profile-placeholder.svg`.
Add your photo under `static/images/`, update `profileImage` in `hugo.toml`, and change the image alt text in `layouts/index.html`.

The supplied CV is `static/files/Lorenzo Rocchi CV-2.pdf`, linked from the CV page.
If you replace it, update the PDF URL in `content/cv/_index.md`.

## 7. Update the site

For example, to add a publication:
- Edit `content/publications/_index.md`
- Add a new item using the existing format
- Commit and push:

```powershell
git add .
git commit -m "Update publications"
git push
```

## Notes
- Everything in this repository is public once published. Do not commit private data.
- The workflow uses GitHub's official Pages artifact/deployment actions.
- If you use a different repository name, update the URL/base URL and deployment setup accordingly.
