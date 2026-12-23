# The Creative Gita

React and Vite. Use Node 22 or later and npm ci, then npm run dev. Run npm run build for the static site in dist. Hash routes support direct links.

The original curriculum is preserved in src/course.json. The seven experiments and 100 practice assignments supplement the 20 original principles. There are no published placeholders for the other 980 potential principles. Old deep links to unwritten principles show the relevant study instead. Progress is stored only in the current browser. No accounts or third-party analytics.

The cover uses original landscape and portrait artwork with a palette inspired by Video-6697. The uploaded reference videos are not included in the website. Inter is bundled locally under the SIL Open Font License.

## Run and compare screens

Use Node.js 22.12 or newer. Open a terminal inside this folder and run

    npm ci
    npm run dev

Open the local address Vite prints. Add /compare.html to the local address to compare a desktop viewport with different phone sizes. The comparison page is a development tool and is excluded from the production build. It uses real responsive frames inside the browser. It does not emulate touch, device hardware or browser chrome.

## Check and deploy

    node verify.mjs
    npm run build
    npm run preview

The first command renders every course page and follows its internal links. The second builds the site. The last command serves the build locally. For hosting at a domain root, upload the contents of dist to a static host. Development files and editor settings do not need to be uploaded.

## Where to edit

- src/main.jsx contains the screens, navigation, transition timing and principle challenges.
- src/style.css contains the visual design, motion and responsive breakpoints.
- src/Study.jsx draws the seven interactive diagrams.
- src/course.json contains element names, colours, topics and principle descriptions.
- src/studies.js contains the introductions and exercise briefs.
- index.html contains the document metadata and loading animation.
- public/portrait.webp and public/studio.webp are the portrait and landscape covers.

The ZIP excludes account-specific hosting settings, Git history, generated build output and installed packages.
