---
name: less-but-better
description: "Applies Simon Lund's design manifest, 'Less, but better' (Dieter Rams' process as a way of deciding, never a look; phones designed apart from tablets and up; dos and don'ts with their sources), to whatever is being designed or reviewed. Use when designing, building or refining a component, screen, app or design system, when a design looks 'generic' or 'just functional', when the user asks 'is this Rams', 'less but better', 'make this mine', or calls /less-but-better."
license: MIT
---

# Less but better: apply the manifest

The rules don't live in this file. They live in the manifest, and this skill applies them, so that
changing the manifest changes every design that follows.

## 1. Read the manifest first, every time

Read `references/manifest.md`, beside this file, whole: the four steps, the size classes, the dos
and don'ts. If the file is missing, say so and stop; don't work from memory of an older version.

## 2. Apply it

Work on the real thing: renders or screenshots of every state, at phone width and at tablet-and-up
width. Write each answer down.

**Building something new:**
1. State the organising idea in one sentence, the grid and spacing rhythm, the type scale and the
   one colour with its meaning, before any code.
2. Decide compact and regular separately: what each class shows, and what the phone leaves out on
   purpose.
3. Build, render every state, then run steps 2 to 4 of the manifest on the render and fix before
   showing it.

**Reviewing something:**
1. Name its organising idea in one sentence, or say it's missing.
2. Run the four steps and the size classes, then the dos and don'ts that apply.
3. Report findings by step, each with the change to make. No hedging: request the change or leave
   it out.

## 3. Feed it back

When a review or a build turns up a rule that isn't in the manifest yet (a new kind of mistake, a
measured detail like the 0.36 pill rule), propose it to the user as a dos or don'ts line with its
origin (date, what happened). A rule found once and not written down gets found again.

`references/manifest.md` is a generated copy, replaced on every update. Its source is `MANIFEST.md`
at the root of github.com/simon-lund/skills: in that repository, add an agreed line there and run
`pnpm sync`. Anywhere else, keep an agreed line in the project's own instructions.

Related skills, when they are installed: `screen-sense` (does a screen make sense, every user
path), `ux-craft`, `emil-design-eng` (motion), `impeccable`.
