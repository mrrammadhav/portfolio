# Ram Madhav · Portfolio

Live website: https://mrrammadhav.github.io/portfolio/

## Update your details (no code changes)

Everything on the site comes from **one file: `js/data.js`**. Edit it, upload it to GitHub (**Add file → Upload files**, same name replaces the old one) and the site updates. You never need to touch `index.html`, `main.js` or `style.css`.

`js/data.js` holds: name and headline, about, skills, education, certifications, problems-solved counts, resume details and projects. The Projects / Certifications / Skills / Problems Solved numbers at the top are counted automatically. If you delete a whole section's data, that section and its menu link disappear.

## Problems-solved count (updates itself)

A GitHub Action (`.github/workflows/update-stats.yml`) reads your LeetCode and GeeksforGeeks profile links from `js/data.js` and saves the counts to `js/stats.js` **every day at 9:30 AM India time** (04:00 UTC). It also runs once whenever you upload that workflow file, and you can run it by hand: **Actions tab → Update problems-solved counts → Run workflow**.

If a run fails to save, go to **Settings → Actions → General → Workflow permissions** and choose **Read and write permissions**. Also make sure the `.github` folder was really uploaded (hidden folders are skipped by some drag-and-drop uploads). Use **Add file → Create new file** and type `.github/workflows/update-stats.yml` as the name if needed.

The website also asks LeetCode / GeeksforGeeks directly each time it opens, so a visitor normally sees the real current number.

## Add a project tile

Each tile shows: **title, description, tech, tools, AI tools, live project** and **source code**. Live project and Source code are buttons that open the real links.

### Automatic (just the repo name)

1. Make sure the repo's `README.md` **starts with the header below**.
2. In `js/data.js`, add the repo name to `projects.repos`:

```js
repos: [
  "campus-arcade",
  "familyfin",
  "my-new-repo"
],
```

The site reads that README on every visit and builds the tile. Edit the README on GitHub and the tile updates by itself.

- If **AI Tools** has a value (for example Claude), the tile goes under **Vibe Coded Projects**.
- If **AI Tools** is empty or `None`, it goes under **Own Coding Projects**.
- For a repo owned by someone else, write `"owner/repo"`.

### Manual (type the details yourself)

Add an entry to `projects.manual` in `js/data.js` (see the Train Ticket Management example). Set `category` to `"college"`, `"vibe"` or `"own"`. Leave `live` or `source` as `""` if there is no link; that button is then hidden.

## README header every repo must start with

```
# Project Name — Short Tagline

> One or two sentences describing the project.

**Tech:** React, Vite, JavaScript
**Tools:** GitHub, GitHub Pages
**AI Tools:** Claude
**Live site:** https://your-username.github.io/your-repo/
**Repository:** https://github.com/your-username/your-repo
```

Rules:

- The first line must be `# Title`. The part before ` — ` is used as the tile title.
- The `>` line is the description.
- Put each label on its own line, exactly as spelled, and separate items with commas.
- Put two spaces at the end of each line (or a blank line between them) so GitHub shows them on separate lines. The site reads them either way.
- No live site? Write `None` or leave it out and the Live project button is hidden. No Repository line? The button points to the repo itself.
- Everything after the header can be as long as you like.

If a tile does not appear, open your site with `?check` at the end (for example `https://mrrammadhav.github.io/portfolio/?check`) to see which repo failed and why. Repos must be **public**.

## Publish it free on GitHub Pages

1. Create a **public** repository named `portfolio`.
2. Upload everything in this folder (`index.html` must sit at the top level).
3. Go to **Settings → Pages**, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
4. After 1–2 minutes the site is live at https://mrrammadhav.github.io/portfolio/

## Files

| File | What it is |
|---|---|
| `js/data.js` | **All your details. The only file you edit.** |
| `js/stats.js` | Problems-solved counts, written automatically by the Action. Do not edit. |
| `scripts/update-stats.mjs` | The script the Action runs |
| `.github/workflows/update-stats.yml` | The daily 9:30 AM schedule |
| `index.html` | Page shell |
| `js/main.js` | Builds the page from data.js, fetches READMEs, menu, dark mode, effects |
| `css/style.css` | Colours, fonts, layout and animations |
| `assets/resume/Ram_Madhav_Resume.pdf` | The Download Resume button |
| `404.html` | Friendly page for broken links |
