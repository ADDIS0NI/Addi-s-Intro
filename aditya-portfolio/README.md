# Aditya Soni, portfolio

A React portfolio built around one idea: the site is a master data record. The hero record fills
itself, runs a duplicate check over 120,000 records, gets stamped Approved and moves from DEV to
QAS to PRD. The rest of the page uses the same language of green-bar ledger paper, carbon-blue
approval stamps and transport requests.

## Stack

- React 19 and Vite 6
- GSAP 3.13 with `@gsap/react` (`useGSAP`), ScrollTrigger, SplitText, ScrambleText, DrawSVG,
  MotionPath, Flip, Draggable and Inertia. All of these are free in the public `gsap` package.
- Lenis smooth scrolling, driven by GSAP's ticker
- Archivo (variable width and weight) and IBM Plex Mono from Google Fonts

## Run it locally

You need Node.js 18 or newer.

```bash
npm install
npm run dev
```

Open the address Vite prints, usually http://localhost:5173.

To check the production build:

```bash
npm run build
npm run preview
```

## Deploy to Vercel

**From GitHub (recommended)**

1. Push this folder to a new GitHub repository.
2. In Vercel, choose **Add New > Project** and import the repository.
3. Vercel detects Vite. Keep the defaults (build command `npm run build`, output `dist`) and click **Deploy**.

**From the command line**

```bash
npm i -g vercel
vercel        # first deploy, follow the prompts
vercel --prod # deploy to your production URL
```

## Before you publish

Everything personal lives in `src/data/`.

1. **Links.** In `src/data/profile.js`, fill in `links.github`, `links.linkedin` and `links.resume`.
   An empty link hides its button.
2. **Resume.** Put `resume.pdf` in `public/` and set `links.resume` to `'/resume.pdf'`.
3. **DriveConnect live link.** In `src/data/projects.js`, set `link` on DriveConnect to show a
   "Visit the live app" button.
4. **Skills matrix.** `src/data/skills.js` maps every skill to the projects where it was used.
   Check each one, especially Node.js and GSAP on the MDM Hub, and remove anything you can't
   talk through in an interview.
5. **Availability line.** `profile.availability` shows in the nav. Set it to `''` to hide it.
6. **Social preview.** After your first deploy, change `og:image` in `index.html` to the full
   URL, for example `https://your-site.vercel.app/og.png`. LinkedIn needs a full URL.

## Project layout

```
src/
  App.jsx                 page order, preloader hand-off, smooth scroll setup
  lib/gsap.js             registers every GSAP plugin in one place
  lib/scroll.js           Lenis + ScrollTrigger sync, scrollTo helper
  lib/trigram.js          trigram similarity and edit distance for the lab
  data/                   all text, projects, skills and sample records
  components/
    Preloader.jsx         "Importing transport into PRD" intro
    Hero.jsx              variable-width name with cursor proximity effect
    RecordCard.jsx        the self-filling, self-approving record
    Marquee.jsx           velocity-reactive stack band
    Manifesto.jsx         paragraph that inks in as you scroll
    Ledger.jsx            printed totals with count-up
    Architecture.jsx      pinned diagram with a packet travelling the stack
    Projects.jsx          pinned horizontal gallery
    visuals/              animated mini-apps for each project
    DuplicateLab.jsx      working duplicate checker with Flip reordering
    Skills.jsx            throwable skill pile and skills-to-projects matrix
    Journey.jsx           timeline and recognition
    Contact.jsx           closing section and footer
```

## Accessibility

- Respects `prefers-reduced-motion`: no preloader delay, no smooth scrolling, no pinning, and
  every animated element shows its final state.
- The custom cursor only appears on devices with a mouse.
- Keyboard focus is visible everywhere, and there's a skip link.
- On screens narrower than 1024px the pinned sections become normal stacked sections.
