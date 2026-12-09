# Nitesh Kumar — Senior QA Engineer Portfolio

A dark-themed, responsive personal portfolio website built with semantic **HTML5**, modern **CSS3**, and **Vanilla JavaScript** — zero build tools or external runtime dependencies required.

- **Name:** Nitesh Kumar
- **Title:** Senior QA Engineer (5 Years Experience)
- **GitHub:** [github.com/niteshchandel](https://github.com/niteshchandel)
- **LinkedIn:** [linkedin.com/in/nitesh-chandel](https://www.linkedin.com/in/nitesh-chandel/)

---

## Project Structure

```text
QA-Portfolio/
├── index.html                  # Complete 15-section semantic portfolio
├── logibids-customer.html      # Dedicated Logibids – Customer Application QA documentation page
├── scheduled-taxi-ride.html    # Interactive Scheduled Taxi Ride workflow & QA documentation
├── css/
│   └── style.css               # Dark UI theme, responsive grid & animations
├── js/
│   ├── script.js               # Navigation, scroll-spy, domain filters, 10 case studies, contact form
│   ├── logibids-customer.js    # Module-wise QA documentation & 7-column test case tables
│   └── scheduled-taxi-ride.js  # Interactive scheduler, bidding, radar radius & payment gate JS
├── assets/
│   ├── images/
│   │   └── favicon.svg         # Custom NK monogram SVG favicon
│   ├── icons/                  # Reserved for additional custom icons
│   └── resume.pdf              # Downloadable PDF resume
├── documents/
│   └── sample-test-cases.csv   # Sample manual QA test cases
└── README.md                   # Local setup & GitHub Pages deployment guide
```

---

## Run Locally in VS Code

### Option 1: VS Code Live Server (Recommended)
1. Open the `QA-Portfolio` folder in **VS Code**.
2. Install the **Live Server** extension (`ritwickdey.LiveServer`).
3. Open `index.html`.
4. Click **Go Live** in the bottom-right status bar (or right-click `index.html` → **Open with Live Server**).

### Option 2: Local HTTP Server via Terminal
```powershell
cd d:\QA-Portfolio
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

---

## GitHub Pages Deployment Guide

### Option A: Personal Site (`https://niteshchandel.github.io`)
1. On GitHub (`https://github.com/niteshchandel`), create a **public** repository named **`niteshchandel.github.io`**.
2. Initialize Git locally and push this project:
   ```powershell
   cd d:\QA-Portfolio
   git init
   git add .
   git commit -m "feat: initial Senior QA Engineer portfolio website"
   git branch -M main
   git remote add origin https://github.com/niteshchandel/niteshchandel.github.io.git
   git push -u origin main
   ```
3. Open the repository on GitHub → **Settings** → **Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
5. Select branch **`main`** and folder **`/ (root)`**, then click **Save**.
6. Wait 1–2 minutes for GitHub Actions to finish deploying. Your portfolio will be live at:
   `https://niteshchandel.github.io/`

### Option B: Project Repository (`https://niteshchandel.github.io/qa-portfolio/`)
1. Create a public repository named e.g. `qa-portfolio` under `https://github.com/niteshchandel`.
2. Push using `git remote add origin https://github.com/niteshchandel/qa-portfolio.git` and `git push -u origin main`.
3. Enable **Settings → Pages → Deploy from a branch (`main`, `/ (root)`)**.
4. All asset paths in `index.html` (`css/style.css`, `js/script.js`, `assets/resume.pdf`, `documents/sample-test-cases.csv`) are relative, so the site works seamlessly under both root and subpath URLs.

---

## Updating the Website in the Future

1. Edit `index.html`, `css/style.css`, `js/script.js`, or replace `assets/resume.pdf` with an updated resume PDF.
2. Preview changes locally in VS Code using Live Server.
3. Commit and push to `main`:
   ```powershell
   git status
   git add .
   git commit -m "update: refresh portfolio details"
   git push origin main
   ```
4. GitHub Pages will automatically rebuild and publish your changes within 1–2 minutes.
