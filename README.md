# Adnan Hussain — Portfolio

A responsive, animated portfolio built with HTML, CSS, and JavaScript. Features six visual project studies, architecture dialogs, keyboard-accessible discipline tabs, and a searchable archive of all 27 public GitHub repositories (including labeled forks).

## Preview

Run `python -m http.server 8080` in this directory, then visit http://localhost:8080. A web server is required to load `projects.json`.

## Content

`projects.json` contains descriptions, technology stacks, workflow diagrams, repository links, and available homepage links. Content was checked against public repository metadata, README files, and file lists on December 11, 2026. Repositories with limited documentation are explicitly described that way. Diagrams illustrate workflows; they are not live application telemetry. No employment history, performance metrics, or qualifications have been invented.

## Validation

Run `node --check app.js` and `node scripts/validate.mjs`.

## Deployment

`.github/workflows/pages.yml` validates and publishes only the public website assets to GitHub Pages on pushes to `main`, or by manual workflow dispatch. The configure-pages step requests Pages enablement if needed; repository permissions and account settings must allow it. The deployment URL is https://f2236.github.io/About_Me/.

Motion respects the operating system's reduced-motion preference. The site works without external JavaScript libraries; Google Fonts has local system font fallbacks. Contact uses real email/phone links rather than a simulated form submission.

## CV expansion and readability update

The portfolio includes all 27 public repositories plus five additional CV projects, with detailed project explanations, technology stacks, career history, education, achievements, and CV-based biographical details. CV-only projects have no invented repository links. Private client repositories remain confidential. The contact number follows the supplied CV. Reported CV metrics are labeled with their source and evaluation limits. HTML uses character entities and JavaScript uses Unicode escapes to prevent Windows encoding corruption. Validation checks for encoding regressions.
