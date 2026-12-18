# BrainSpark

BrainSpark is a lightweight general-knowledge quiz built with plain HTML, CSS, and JavaScript. Choose a category, answer 10 timed questions, use hints and 50:50, and track your best scores in the browser.

## Run locally

Open `index.html` in a browser, or serve the repository root with any static file server. No build step or dependencies are required.

## Publish with GitHub Pages

The workflow in `.github/workflows/pages.yml` publishes the repository root whenever changes are pushed to `main`.

1. In the repository, open **Settings → Pages** and set the build and deployment source to **GitHub Actions** if it is not already selected.
2. Push a commit to `main`, or run **Deploy BrainSpark to GitHub Pages** from the **Actions** tab with **Run workflow**.
3. Wait for the workflow to finish successfully. The public site URL is shown in **Settings → Pages**.

The workflow uploads the repository root as the Pages artifact, so keep `index.html` at the root. This is a static site and does not require a server-side runtime.
