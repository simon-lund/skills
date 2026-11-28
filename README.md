# skills.simon-lund.com

My design manifest and the agent skills that apply it, in one repository.

- **`MANIFEST.md`** is the source of the rules: "Less, but better".
- **`skills/<name>/`** is what an agent installs: a `SKILL.md` and what it reads on demand, in the
  open [Agent Skills](https://agentskills.io/specification) format.
- **The site** shows both: the manifest as the front page, and one page per skill with why it
  exists, where it came from, the rules behind it, and the skill's own text.

```sh
npx skills add simon-lund/skills                       # all of them
npx skills add simon-lund/skills --skill screen-sense  # one
npx skills update                                      # a later version
```

The [skills CLI](https://github.com/vercel-labs/skills) does the installing and updating; this
repository builds no registry of its own. A folder of skills in `skills/` is one already.

Stack: SvelteKit 3 (`#lib` imports) + Svelte 5 runes, TypeScript, Tailwind v4, every page
prerendered, on a Cloudflare Worker (`wrangler.jsonc`). Package manager: pnpm, standalone. The
shell, the theme and the parts are the registry's (ui.simon-lund.com), so the sites
read as one.

## Foundations

The organising idea: **one reading column. The manifest is the front page; a skill's page says
what it is, why, and shows the text itself.**

- **Grid and rhythm:** 8px. One linear column beside the sidebar; on a phone the sidebar becomes a
  row of links. 16px gutters on the phone, 32px from tablet. Text keeps a reading width (65ch).
- **Type:** Libre Baskerville for titles, Inter for text in two weights (400, 500), JetBrains Mono
  for commands and file names.
- **Colour:** cream, ink and stone. Copper keeps the registry's one meaning, what you act on right
  now: the focus ring, and the primary action inside a figure's drawn interface. Do and Don't are
  told apart by the word, not by green and red.
- **Surfaces:** flat. What is shown as a thing (a skill's description, its text, a figure's
  drawing, a command) sits on the muted surface.

## One source

| Source | Read by | Becomes |
| --- | --- | --- |
| `MANIFEST.md` | `scripts/content.js` | the front page: parts, and every list item as a rule with an anchor |
| `MANIFEST.md` | `pnpm sync` | `skills/less-but-better/references/manifest.md`, so the installed skill is self-contained |
| `skills/app-shell/assets/app-shell.css` | `pnpm sync` | the same file in `app-navigation` and `lists-and-tables`: the CLI installs each skill's folder alone, so a skill carries what it stands on |
| `skills/app-navigation/assets/app-navigation.css` | `pnpm sync` | the same file in `lists-and-tables`, for Back on the pages a row leads to |
| `skills/<name>/SKILL.md` | `scripts/content.js` | the skill's page: its description and its text |
| `src/lib/site/catalogue.ts` | `library.ts` | the list of skills, each with a tagline and the rules it applies |

Three things fail the build instead of going out wrong:

- **A skill an agent can't load:** a name that isn't its folder's, a missing or too long
  description, frontmatter that isn't valid YAML (a description with `: ` in it has to be quoted).
- **A rule that moved:** the catalogue and the figures name a rule by a phrase of its text, and a
  phrase has to match exactly one rule. Reword a rule in `MANIFEST.md` and the build names the
  skill that pointed at it.
- **A stale copy:** `pnpm build` and `pnpm check` stop when a copy (the list is `copies` in
  `scripts/content.js`) is behind its source.

Folders, catalogue and pages have to be the same set: a skill without a page, or a page without a
skill, also stops the build.

A skill is read in two parts, so a page downloads only the skill it shows:

- **What it is**, for every page: its name, its description and the paths of its files
  (`virtual:skills`). The sidebar, the front page and the checks above need no more.
- **What its files hold**, for its own page: `SKILL.md` as it is and rendered, the references and
  the base code (`virtual:skills/<name>`). A file that is a copy is not shipped again: the pages
  that show it share the source's text, and each puts its copy's note before it.

## Layout

| Path | What |
| --- | --- |
| `MANIFEST.md` | the manifest |
| `skills/<name>/` | one skill: `SKILL.md`, `references/` for what it reads on demand, `assets/` for base code it ships (CSS, HTML). Only what an agent needs: the CLI installs the whole folder |
| `scripts/content.js` | reads the manifest and the skills; `vite.config.ts` hands them to the pages as modules: `virtual:manifest`, `virtual:skills` (every skill, without its files' text) and `virtual:skills/<name>` (what one skill's files hold) |
| `scripts/sync.js` | `pnpm sync`: writes the copies; `--check` only tells |
| `src/routes/demos/` | every file of a skill's `assets/` as a real page, e.g. `/demos/app-navigation/assets/index.html`. Written out on the server from `virtual:demos`, which no page imports |
| `src/lib/site/` | the site's own parts: the sidebar, the rule list, the copyable command, `frame.svelte` (a document in a window of a set width), `skill/` (the parts of a skill's page), `figure/` (a rule as a picture) |
| `src/lib/figures/` | one file per figure, and `index.ts`, which says which rule each belongs to |
| `src/routes/+page.svelte` | the front page |
| `src/routes/skills/<name>/+page.svelte` | a skill's page: what only a person writes (why, where from, how to tell it works), composed from the `Skill*` parts. It imports its own skill's files, `virtual:skills/<name>` |

## Run it

Node 24 and pnpm 11, from the repository's root:

```sh
pnpm install
pnpm dev                 # http://localhost:5175
pnpm sync                # after changing MANIFEST.md or app-shell.css
pnpm check               # the copy is current, every skill loads, svelte-check
pnpm build               # the site into .svelte-kit/cloudflare
pnpm deploy              # … and wrangler deploy to skills.simon-lund.com
```

`npx skills add . --list` in this folder shows what the CLI finds. `.claude/launch.json` starts
both servers for Claude Code's preview: `skills` (the site) and `skills-assets` (the `skills/`
folder as plain files, on port 5176).

## Adding a skill

1. `skills/<name>/SKILL.md`: `name` (the folder's) and a quoted `description` that says what it
   does and when to use it, then the text. Keep it under about 500 lines; move detail an agent
   needs only sometimes into `references/`. No paths of one machine, no names of one project: a
   skill has to work where it is installed.
2. An entry in `src/lib/site/catalogue.ts`: a tagline, and the rules of the manifest it applies,
   each by a phrase of the rule.
3. `src/routes/skills/<name>/+page.svelte`, composed like the others: `SkillTrigger`, Install,
   Why it exists, Where it came from (the real moment, with its date), The rules behind it, How to
   tell it works, The skill. Only what happened goes on the page: no invented incident. The page
   imports its skill's files and hands them to `Skill`, which is how it says which skill it shows:
   `import content from 'virtual:skills/<name>'`, then `<Skill {content}>`. Import no other
   skill's files there, or the page downloads them too.

A pattern skill (`app-shell`, `app-navigation`, `lists-and-tables`) also ships base code. Put it
in `assets/`: plain CSS, and HTML pages that link the CSS beside them and each other. Every link
in an example leads to a page that exists. Name the pages to open first as `demos` in the skill's catalogue entry, and
put `SkillDemo` under `SkillTrigger`: the page then shows each in a phone-wide window and a
desktop-wide one, from the same files an agent copies, and follows the links inside them.
`SkillText` lists the code.

The frames run no script and never load an address (the browser inside Claude's desktop app
refuses that). So a part that needs a script is `hidden` in the markup and shown by the script,
and nothing stands dead in a frame. Test an example as a real page too: under `/demos/` on the site, or with the
launch config `skills-assets` (http://localhost:5176/<name>/assets/<file>.html). A size class is a
width, so it has to be seen in a real window, not only in the page's frames.

## Adding a figure

A figure is a rule as a picture: the mistake beside the fix, drawn as real markup with the site's
tokens. `src/lib/figures/<name>.svelte` composes `Figure`, `FigureCase`, `FigureStage` and
`FigureCaption`. If it belongs to a rule of the manifest, name the rule in
`src/lib/figures/index.ts` and the front page shows it under that rule. If it belongs to one
skill's story, the skill's page places it.
