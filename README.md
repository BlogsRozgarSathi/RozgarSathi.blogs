# RozgarSathi Blog

Static HTML/CSS/JavaScript blog for GitHub Pages.

## Main structure
- `index.html`: public homepage; displays 10 published articles per page.
- `admin/index.html`: browser-based article registry editor.
- `posts/`: individual manually authored article HTML pages.
- `data/posts.json`: article metadata registry.
- `assets/css/main.css`: shared black/white/grey styling.
- `assets/js/blog.js`: homepage pagination and article previews.

## Add a new article
1. Create `posts/00003.html` (use the next unused five-digit code).
2. Add an object to `data/posts.json`:
   - `id`: five-digit string, e.g. `"00003"`
   - `title`, `slug`, `category`, `excerpt`
   - `url`: `"posts/00003.html"`
   - `image`: path to thumbnail
   - `author`, `date` (`YYYY-MM-DD`), `status` (`draft` or `published`)
3. Set status to `published` when ready.
4. Commit and push the HTML file, image and JSON update to GitHub.

The homepage reads the JSON file and automatically shows the newest published articles, 10 per page.

## Edit through Admin
1. Open `/admin/`.
2. It attempts to load `../data/posts.json`. If it does not, use Import JSON.
3. Search for the five-digit article code and edit the record.
4. Click **Download updated JSON**.
5. Replace `data/posts.json` in the repository with the downloaded file and push to GitHub.

## Important static-hosting limitation
GitHub Pages serves static files. The admin page cannot directly commit changes to the repository. It downloads the updated JSON for you to commit. The admin does not create or edit the actual article HTML files or upload images; those are still managed in the repository.

## Local testing
Do not open `index.html` directly with `file://`. Use GitHub Pages after pushing, or run a local static server from this folder, for example:
`python -m http.server 8000`
Then visit `http://localhost:8000`.

## Before launch
Review privacy/terms to match the actual services and analytics used. Configure the custom domain and DNS separately. Keep admin out of public navigation; `noindex` is not access control.
