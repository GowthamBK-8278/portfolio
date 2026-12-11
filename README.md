# Gowtham — 3D AI & Data Science Portfolio

A dark, futuristic 3D personal portfolio built with **HTML5**, **CSS3**, and **Vanilla JavaScript (ES Modules)**, powered by **Three.js**, **GSAP + ScrollTrigger**, **Lenis**, and **Lucide Icons**.

## Folder Structure

```text
portfolio/
├── index.html
├── css/
│   ├── style.css
│   ├── animations.css
│   └── responsive.css
├── js/
│   ├── main.js
│   ├── three-scene.js
│   ├── animations.js
│   └── smooth-scroll.js
├── assets/
│   ├── images/
│   ├── icons/
│   ├── models/
│   └── Gowtham_B_Resume.pdf
├── admin.html
├── admin.css
├── admin.js
├── config.js
├── _redirects
└── README.md
```

## Running Locally

Because the site uses ES Modules (`<script type="module" src="js/main.js">`), serve it through a local HTTP server (such as VS Code Live Server or Python):

```bash
python -m http.server 8085 --directory E:\My_Portfolio
```

Then open:
- **Live Portfolio**: `http://localhost:8085/portfolio/`
- **Admin Panel**: `http://localhost:8085/.admine/`
