<div align="center">

# PARTH PATIL — PORTFOLIO

**Developer | Gamer** · Nagpur, India

A personal portfolio built like a retro CRT terminal. It has a boot sequence, an intro film, a live player HUD, an RPG skill tree and an interactive command palette.

[![Live site](https://img.shields.io/badge/LIVE_SITE-parth--patil--portfolio--omega.vercel.app-white?style=for-the-badge&labelColor=000000)](https://parth-patil-portfolio-omega.vercel.app)

![Next.js 15](https://img.shields.io/badge/Next.js_15-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React_19-000000?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-000000?style=flat-square&logo=typescript&logoColor=3178C6)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS_v4-000000?style=flat-square&logo=tailwindcss&logoColor=38BDF8)
![Vercel](https://img.shields.io/badge/Deployed_on_Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

<img src="docs/home.png" alt="Home page of Parth Patil's portfolio" width="760" />

</div>

---

## About

I am **Parth Patil**, a developer and gamer from Nagpur, India. I build full-stack web and mobile apps with TypeScript, React, Node.js and Express. Off the screen, I play the piano, cook and sketch.

This site is my corner of the web. It shows my projects, the games that shaped how I think, my hobbies, my resume and a guestbook.

---

## What is inside

| # | Page | Route | What you get |
|---|------|-------|--------------|
| 01 | **Home** | `/` | Boot sequence, intro film, terminal HUD and quick links |
| 02 | **About** | `/about` | Intro, tech stack and toolkit |
| 03 | **Projects** | `/projects` | 9 projects with a detail page for each one |
| 04 | **Gaming** | `/gaming` | RPG skill tree, game cards with real logos and lessons |
| 05 | **My hobbies** | `/hobbies` | Piano, cooking and sketching |
| 06 | **Guestbook** | `/guestbook` | Leave a message right in the browser |
| 07 | **Blogs** | `/blog` | Writing space, ready for new posts |
| 08 | **Contact** | `/contact` | Contact form and direct channels |
| 09 | **Resume** | `/resume` | Full resume with a PDF download |

---

## Highlights

### Boot sequence and intro film
The site opens with a short boot loader, then a full-screen animated film. The film fades out and reveals the home screen. This happens on every fresh load, like a game start screen.

### Terminal home screen
The home page looks like a command line. It types out connection lines, shows a large ASCII name, a live player HUD and a working terminal you can open with `Ctrl + ~`.

The HUD shows **level, allies, games played, skill bars, top played games** and **Currently: A Plague Tale: Requiem**.

### Command palette
Press `Ctrl + K` (or `⌘ + K` on Mac) to open a command palette. Jump to any page, any project or a social link with the keyboard.

### Three themes and a glitch switch
Switch between **MONOCHROME**, **AMBER_RETRO** and **MATRIX_GREEN**. The glitch effect can be turned on or off. Both choices are saved in the browser.

### Snow particles and custom cursor
White particles fall like snow on every page. A custom cursor follows the pointer.

### RPG skill tree
The Gaming page turns my skills into an RPG skill tree. It has 4 branches and 21 nodes, from Curiosity and Systems Thinking to Grit and Focus. Select any node to read what it means. The tree also has a phone layout.

### Game cards with real logos
Six games shaped how I think: **God of War**, **The Last of Us**, **Elden Ring**, **Minecraft**, **Red Dead Redemption 2** and **Ghost of Tsushima**. Each card shows the real game logo and the lessons I took from it. The Konami code (`↑ ↑ ↓ ↓ ← → ← → B A`) is hidden here too.

### Projects
Every project has its own page with an overview, the stack, key highlights and links to the live demo and source code. Projects include an AI event planner that reached the **top 5 among 1,500 teams at VNIT AXIS AI Ideathon 2026**.

### Hobbies
A quiet page off the clock: a visual piano keyboard, cooking photos and sketching.

### Small details
- Guestbook messages are saved in your browser, so you can try it without an account.
- The contact form opens your mail app with the message ready to send.
- The resume page has a downloadable PDF.
- Works on a 390 px phone and on desktop screens.

---

## Featured projects

| Project | What it does | Stack |
|---------|--------------|-------|
| [TaskFlow](https://github.com/Parth-191006/To-do) | Offline Android to-do app with natural-language capture, Pomodoro timer and habits | React Native, Expo, TypeScript, SQLite |
| [Recipe Pilot](https://parth-191006.github.io/Recipe-pilot/) | Offline recipe app that turns a recipe into an aisle-by-aisle shopping list | Flutter, Dart, Android |
| [SafePath](https://github.com/Parth-191006/safepath) | Safety-ranked routes for women travelling alone, with an SOS button | TypeScript, React Native, Node.js |
| [The Vesper Archive](https://the-vesper-archive-bdyaya.freebuff.site) | Timed-entry ticket booking for a gothic museum | TypeScript, Full-stack, SVG |
| [FixIt Campus](https://fix-it-campus.streamlit.app) | Snap a campus problem, Gemini sorts it into a maintenance ticket | Python, Streamlit, Gemini |
| [Event Planning Assistant](https://event-planning-assistant-production.up.railway.app/) | Five AI agents plan a college event from start to finish | Python, Streamlit, Gemini, Railway |

More work on the [projects page](https://parth-patil-portfolio-omega.vercel.app/projects).

---

## Tech stack

- **Framework:** Next.js 15 (App Router) with React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4, with a small custom design system in `src/app/globals.css`
- **Fonts:** Inter, JetBrains Mono, Space Grotesk and Instrument Serif through `next/font`
- **Icons:** lucide-react
- **Deployment:** Vercel

The site uses no UI kit and no database. All content lives in one file, so text, projects, games and links are easy to change.

---

## Run locally

You need Node.js 18.18 or newer.

```bash
git clone https://github.com/Parth-191006/My_portfolio.git
cd My_portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # production build
npm run start   # serve the production build
```

---

## Project structure

```text
public/
  images/           project covers, game logos, hobby photos
  intro.mp4         intro film clip
  resume.pdf        downloadable resume
  icon.svg          site icon
scripts/
  make-resume-pdf.mjs
src/
  app/              pages: home, about, projects, gaming, hobbies,
                    guestbook, blog, contact, resume
  components/       UI parts: BootLoader, IntroFilm, SkillTree,
                    CommandPalette, SiteParticles, HomeExperience, ...
  data/
    content.ts      all site content in one place
    seo.ts          hidden SEO text for the home page
docs/
  home.png          preview image used in this README
```

To change any text, project, game, hobby or link, edit [`src/data/content.ts`](src/data/content.ts).

---

## Deploy

The site is live on Vercel at [parth-patil-portfolio-omega.vercel.app](https://parth-patil-portfolio-omega.vercel.app).

To deploy your own copy, import the repo on [vercel.com](https://vercel.com/new) or run:

```bash
vercel deploy --prod
```

---

## Connect

- **Email:** [parthp1928@gmail.com](mailto:parthp1928@gmail.com)
- **GitHub:** [@Parth-191006](https://github.com/Parth-191006)
- **LinkedIn:** [parth-patil-988147321](https://www.linkedin.com/in/parth-patil-988147321)
