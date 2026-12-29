# Copilot instructions

## Repository overview

- This is a Hugo static site for Worcester County Swimming Association.
- The root `hugo.toml` configures the title, `en-gb` locale, canonical base URL, `wcsaTheme`, and section-based main menu.
- WCSA content belongs in root `content/`; site-owned images and downloadable files belong in root `static/`.
- The presentation theme is in `themes/wcsaTheme/`. Theme `content/` and `hugo.toml` are starter/example files, not WCSA source content.
- The generated `public/` directory and Hugo cache files are build output; do not hand-edit or commit them.

## Architecture and conventions

- `themes/wcsaTheme/layouts/baseof.html` owns the page shell and includes the shared head, header, and footer partials.
- `home.html`, `section.html`, `page.html`, and taxonomy layouts supply section-specific content through Hugo's named `main` block.
- Shared templates live in `themes/wcsaTheme/layouts/_partials/`.
- Main navigation is generated from root sections by `sectionPagesMenu = 'main'`; add or update content sections instead of duplicating menu links in templates.
- Content files use TOML front matter delimited by `+++`. Follow existing fields such as `title`, `date`, `draft`, and `featured_image`.
- The archetype creates `draft = true`. A normal build omits drafts, so do not publish a page or change draft status unless the request asks for it.
- Hugo serves root `static/` files from the site root. For example, `static/images/lane-ropes.jpeg` is `/images/lane-ropes.jpeg`.

## Theme, CSS, and JavaScript

- Theme CSS entry point is `themes/wcsaTheme/assets/css/main.scss`. It imports Bulma, theme variables, and component Sass files.
- Use Bulma classes and components for layout and navigation. The existing menu uses a horizontal Bulma navbar.
- Add custom Sass only when Bulma has no suitable component. Put reusable component styles in `themes/wcsaTheme/assets/css/components/` and import them from `main.scss`.
- Preserve the existing light/dark theme variables and the `data-theme` behavior.
- Theme JavaScript and CSS are processed by Hugo Pipes in `_partials/head/`. Keep the development/source-map and production/minified/fingerprinted branches intact.
- JavaScript entry point is `themes/wcsaTheme/assets/js/main.js`.
- Bulma is an npm dependency; run `npm ci` when `node_modules/` is missing.
- Theme assets require Dart Sass and Hugo Extended. The CI workflow installs both plus Go and Node.js.

## Build and validation

- Use an Extended Hugo build because the theme processes Sass and JavaScript through Hugo Pipes.
- Preferred local validation: `hugo --gc`
- Preview locally with `hugo server`
- If dependencies are missing, run `npm ci`. The dev container also requires Dart Sass available on `PATH`.
- CI uses Hugo Extended 0.154.4 and runs `hugo --gc --baseURL "<Pages URL>/" --cacheDir "<cache directory>"`.
- The repository has no configured test or lint runner. A successful Hugo build is the available site-wide validation.
- When changing workflow behavior or deployment configuration, keep `.github/workflows/hugo.yml` consistent with the local build and Pages requirements.

## Change discipline

- Make surgical changes and preserve existing patterns, front matter, partials, and named template blocks.
- Update related layouts, partials, Sass imports, and content together when a change crosses those boundaries.
- Do not alter the theme starter posts or theme example config for WCSA-specific work.
- Check responsive and dark/light presentation after layout or menu changes.
- After implementation, run the smallest relevant validation and finish with `hugo --gc` for site-wide changes.
