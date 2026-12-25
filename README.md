# NIRF Rankings 2017–2025 Dashboard

An interactive dashboard of India's National Institutional Ranking Framework (NIRF) rankings, with statistical trend tests, 3D charts, highlights for the state and institution a visitor chooses, and an institution explorer.

By Prof. (Dr.) T.M. Jacob, Rajagiri College of Social Sciences (Autonomous), Kalamassery, Cochin.

## Publish on GitHub Pages

1. Create a repository, for example `nirf-dashboard`.
2. Upload everything in this folder to the top level of the repository, keeping the `assets` and `data` folders.
3. Open **Settings → Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
4. The site opens at `https://<username>.github.io/nirf-dashboard/`.

It also works on your own computer: open `index.html` in a browser. No internet connection or server is needed.

## Files

- `index.html`: home page, state and institution highlights, methods, about
- 17 category pages, such as `college.html` and `engineering.html`
- `explorer.html`: history of any institution, comparison, what-if scores
- `data/`: the dataset and test results the pages read
- `assets/`: styles, scripts, fonts and Plotly.js (MIT licence)

## Changing the highlights

Visitors choose a state and institution from the drop-down menus; the choice is remembered in their browser. In `assets/js/common.js`, `DEFAULTS` sets what a first-time visitor sees, and `LOOK` sets the icon and colour of each state. A link such as `index.html?state=Kerala&inst=C-11691` opens the site with that choice.

Data source: https://www.nirfindia.org/. This is an independent academic analysis, not an official NIRF page.
