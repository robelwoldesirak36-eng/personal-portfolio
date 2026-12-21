# Robel Woldesirak's Portfolio

This is the updated static portfolio project. It keeps the original jade theme and existing JavaScript interactions, and adds Bootstrap 5 and Tailwind CSS utilities.

## Folder structure

```text
robel_portfolio_bootstrap_tailwind/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
│   └── favicon.svg
└── README.md
```

## Frameworks used

- **Bootstrap 5.3.9:** loaded from jsDelivr. The project uses Bootstrap button and form-control classes, plus its bundled JavaScript.
- **Tailwind CSS v4:** loaded with the browser/Play CDN so the project can be opened immediately without installing Node.js. Tailwind utility classes are used in the HTML.
- **Custom CSS:** keeps the original jade design, responsive layout, animations, and dark theme.

### Important Tailwind production note

Tailwind's official documentation says the browser/Play CDN is for development and is not intended for production. It is convenient for learning and previewing. Before treating this as a production deployment, compile Tailwind into a static CSS file:

1. Install Node.js (LTS).
2. Open a terminal in this project folder.
3. Run:

   ```bash
   npm install -D tailwindcss @tailwindcss/cli
   ```

4. Create `src/input.css` with:

   ```css
   @import "tailwindcss";
   ```

5. Build the CSS:

   ```bash
   npx @tailwindcss/cli -i ./src/input.css -o ./css/tailwind.css --minify
   ```

6. In `index.html`, remove the Tailwind browser script:
   ```html
   <script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"></script>
   ```
   and add this stylesheet link before `css/style.css`:
   ```html
   <link rel="stylesheet" href="css/tailwind.css">
   ```

7. Commit `css/tailwind.css` to GitHub along with the other files. GitHub Pages will then serve the already-compiled CSS without needing a build server.

## Run locally

You can open `index.html` directly in a browser. For a local web server, use VS Code Live Server or Python:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish to the existing GitHub Pages repository

1. Download and extract this ZIP.
2. Open the extracted folder.
3. Replace the matching files in your existing repository with these files.
4. Keep the repository's existing GitHub Pages settings.
5. Commit and push the changes.

Example Git commands:

```bash
git add .
git commit -m "Integrate Bootstrap and Tailwind CSS"
git push origin main
```

## Existing interactions retained

- Dark/light theme with saved preference
- Responsive mobile navigation
- Scroll reveal animations
- Animated skill bars
- Project category filters
- Contact form validation and `mailto:` handoff
- Automatic footer year
- Back-to-top button

## Contact form behavior

The form validates the visitor's entries and opens their email application with a prepared message. It does not send messages to a server. The destination email is set to `robelwoldesirak@gmail.com` to match the email shown in the contact section.

To visit my personal website click: https://robelwoldesirak36-eng.github.io/personal-portfolio/
