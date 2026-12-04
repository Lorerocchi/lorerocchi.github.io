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
2. `content/about.md`
   - Replace the example biography.
3. `content/research/_index.md`
   - Adapt the research description and topics to your actual work.
4. `content/publications/_index.md`
   - Add your papers and links.
5. `content/cv/_index.md`
   - Add your CV PDF as `static/files/CV.pdf`.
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

## 6. Add your CV

Copy your PDF to:

`static/files/CV.pdf`

The CV page links to `/files/CV.pdf`. The PDF itself is not included in this starter because you have not supplied one.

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
