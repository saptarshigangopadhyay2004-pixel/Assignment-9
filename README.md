# React CRUD Blog Application

A static React + Vite blog application with Create, Read, Update, Delete and keyword search. Blog data is stored in the visitor's browser using `localStorage`; no backend server is required.

## Run locally

1. Install Node.js (LTS).
2. Open this project folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite.

## Data persistence

On the first visit in a browser, the app copies the initial posts from `db.json` into `localStorage`. Later changes are saved in that browser. Data is not shared between different browsers/devices and clearing site data removes the saved posts.

To reset the local demo data, open the browser developer console and run:

```js
localStorage.removeItem('react-crud-blog-app:blogs');
location.reload();
```

## Deploy to Netlify

- Build command: `npm run build`
- Publish directory: `dist`

The included `netlify.toml` already sets these values. You can import the GitHub repository into Netlify and deploy.

## Push to GitHub

From this project folder:

```bash
git init
git add .
git commit -m "Fix Netlify deployment and use localStorage for CRUD"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

If the repository already has a remote, do not add it again. Use `git remote -v` to check it, then push with `git push -u origin main`.
