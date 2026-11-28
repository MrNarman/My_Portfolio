# MrNarman portfolio

Personal portfolio of Godrick Narman Mwani. Built with [Astro](https://astro.build) (static output),
plain CSS and a little vanilla JavaScript.

## Commands

Requires Node.js 22.23.4 or newer.

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm install`     | Install dependencies (once per machine)       |
| `npm run dev`     | Start the dev server at http://localhost:4321 |
| `npm run build`   | Build the production site into `dist/`        |
| `npm run preview` | Serve the built `dist/` folder locally        |

## Structure

```
public/                 Files served as-is: favicons, og-image.png, robots.txt, cv/
src/
  assets/images/        Images that Astro optimises (portraits/)
  components/           Small reusable pieces (Header, Footer, ThemeToggle, Section, ProjectEntry, SignalPath)
  data/                 ALL editable content (see below)
  layouts/BaseLayout.astro   Page shell: head tags, SEO, theme setup, header, footer
  pages/                Each file is a URL (index, 404, work/laser-intrusion-detection)
  sections/             One file per homepage section
  styles/               tokens.css (design values), base.css (defaults), global.css (entry)
astro.config.mjs        Site URL and integrations
netlify.toml            Build settings for Netlify
```

## Where to change things

| To change...                          | Edit                                                        |
| ------------------------------------- | ----------------------------------------------------------- |
| Name, email, links, nav, intro, CV    | `src/data/site.js`                                          |
| About text                            | `src/data/about.js`                                         |
| Projects (and the case study text)    | `src/data/projects.js`                                      |
| Skills                                | `src/data/skills.js`                                        |
| Experience and education              | `src/data/path.js`                                          |
| Portraits                             | `src/data/art.js` and `src/assets/images/portraits/`        |
| Colours, fonts, spacing               | `src/styles/tokens.css`                                     |
| Page title and description defaults   | `src/layouts/BaseLayout.astro`                              |
| Site URL (domain or host change)      | `site` in `astro.config.mjs`, and `public/robots.txt`       |
| The CV                                | Replace `public/cv/Godrick-Narman-Mwani-CV.pdf`             |
| Social preview image                  | Replace `public/og-image.png` (1200x630)                    |

## Recipes

**Add a project.** Add an object to `src/data/projects.js` (`slug`, `title`, `status`, `summary`, and
optionally `repo`). It appears in Selected work automatically. For a case study page, set
`caseStudy: true` and create `src/pages/work/<slug>.astro` (copy `laser-intrusion-detection.astro`).

**Add a portrait.** Put the image in `src/assets/images/portraits/`, import it in `src/data/art.js`
and add an entry.

**Add a homepage section.** Create `src/sections/Name.astro` (wrap it in `Section.astro`), import it in
`src/pages/index.astro`, and add a nav item in `src/data/site.js` pointing to `/#id`.

**Change the look.** Edit values in `src/styles/tokens.css`. Dark values are in `:root`, and light
overrides are in `:root[data-theme="light"]`.

## Deployment

Any static host works: build command `npm run build`, publish directory `dist`. Currently deployed on
Netlify. When changing host or domain, update `site` in `astro.config.mjs` and `public/robots.txt`.
The old plain HTML/CSS site is preserved at the `v1-legacy` git tag.