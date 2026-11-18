<!-- Generated from MANIFEST.md at the root of github.com/simon-lund/skills by `pnpm sync`. Edit the source, never this copy. -->

# Less, but better

*A design manifest. Simon Lund, draft v0, 4 November 2026.*

I design for the person using the thing, not for the screenshot. A product earns trust when it
does what it says, shows only what matters now, and holds up when you look closely. Flashy is
easy; finished is hard. This manifest is how I get to finished.

I don't reinvent what already works. In code I choose boring technology, proven and well understood,
so the innovation goes where it matters (Dan McKinley, "Choose Boring Technology"). I design the same
way: I build on ideas that have held up for decades, credit them where they appear, and spend my own
invention on the part that is actually new. What I add is how they fit together, and the moments that
taught me each rule.

The process is Dieter Rams', as a way of deciding, never as a look. No knobs, bezels or beige.
His Braun products used conventions too; what made them his is how each one was decided.
"Weniger, aber besser" (less, but better) is his motto, and the title of this manifest.

---

## The process

*After Dieter Rams' ten principles of good design (Vitsœ, "Good design"), condensed into four steps
I can run on a screen.*

Run the four steps in order, on the real thing: every state, at phone size and at tablet-and-up
size. Write each answer down; a step done in your head gets skipped.

### 1. One organising idea

One grid, one type scale, one colour with one meaning. On Braun's T3 radio (Rams, 1958), the colour
sits only where your hand acts.

- Write the idea in one sentence before drawing anything. No sentence, no design yet.
- Name the grid and the spacing rhythm, the type scale (a few sizes, two weights), and the one
  colour with its one meaning. Everything sits on them.
- Defaults are not an idea. If a screen would look the same in anyone's app (a stock component
  library's look, the stock typeface, a card with a grey border around everything, a status pill on
  every row), this step hasn't happened.

### 2. Reduction until it breaks

Every element has to justify itself, or it goes.

- List every element and the job it does that nothing else does. Remove what has no job. Then
  remove one more and look: if nothing breaks, it stays removed.
- Prefer alignment and space over lines and boxes. Things in a set sit flat; only what floats on
  top gets a shadow.
- One job per screen. Two "one things" on a screen is a bug.
- Removing is a deliverable. A subtraction pass is as valuable as a feature.

### 3. Honesty

The form says what the thing does, and nothing pretends to be more.

- A control looks like what it does. Static text never looks pressable; a destructive act looks
  different from a safe one.
- Nothing fakes status or progress. No spinner for work that isn't running, no "done" before the
  write succeeded, no "live" on a screenshot. A prototype says it's a prototype.
- No ornament standing in for function.
- Never promise what the system can't keep.

### 4. Thoroughness down to the last detail

Proportions and alignment hold up under a loupe. (Rams: good design is thorough down to the last
detail.)

- Measure, don't eyeball. Centre optically by the weight of the text, not its box. Keep radii
  concentric (outer = inner + gap). Line baselines up across columns.
- Every fix becomes a rule or a token, so the next thing gets it for free.
- Optical alignment over mathematical alignment is old typographic craft; the 0.36 rule for a pill
  beside a serif title is one I measured (November 2026).
- Check light and dark, the longest string of every language, the smallest and largest size.

---

## Phones are a different medium

A phone is not a small screen. It's one hand, a short moment, an interruption, a thumb at the
bottom. So I design two size classes apart, as Apple's size classes (Human Interface Guidelines,
"Layout") and Material 3's window size classes do:

- **Compact:** phones.
- **Regular:** tablets and up. Tablet portrait goes with regular, as two panes.

Shared between them: the data, the acts, the words, the primitives. One "remove" means the same
everywhere. Designed per class: layout, navigation, the order of priorities, and sometimes the
features themselves. A phone app may do less on purpose, when that's how people use it there: read
and decide on the phone, write and build on the desktop.

Never squeeze the regular layout into a column. Content to read (articles, docs, a marketing page)
is the exception and may flow.

---

## Dos and don'ts

Each of these came from a real moment, usually a mistake I saw once and don't want to see again.
Where a rule is someone else's, it says whose: most of the experience rules restate Jakob Nielsen's
usability heuristics (NN/g), the motion rules follow Emil Kowalski, and the warmth I aim for comes
from Basecamp and Fizzy by 37signals, refined the way Rams would.

### Experience

- **Do** start from the moment: who, when, what they need in three seconds. A screen is designed for
  a moment, not as a display of data.
- **Do** design every state, and keep them distinct: loading (in the real geometry), error (says what
  to do), empty (says what will appear), data. Plus no-results (never the same as empty), no-access,
  and busy or failed on the row itself.
- **Do** keep local errors local: a failed row shows its error and a retry, not a banner for the
  whole page.
- **Do** give every layer a visible way out. A gesture is never the only way. (Nielsen: user control
  and freedom.)
- **Do** act, then offer Undo, for anything reversible. Ask first only for what can't be undone, or
  what reaches other people or money. (NN/g on confirmation dialogs.)
- **Don't** add a screen per idea. Point at the place that already exists.
- **Don't** move the reader. Sending a message never scrolls someone away from what they're reading.
- **Don't** ask for data for decoration. No location for a weather icon. Permissions one at a time,
  only when their use is plain.

### Interaction

- **Do** decide interaction details in design (gestures, undo, list editing, voice) and write the
  decision down. Only promises, money, scope and data go up as product calls.
- **Do** use the platform's patterns before inventing one. A pattern of my own needs a written reason.
  (Jakob's law: people expect your product to work like the ones they already know.)
- **Do** keep one vocabulary for acts: the same word for the same thing, everywhere. (Nielsen:
  consistency and standards.)
- **Don't** submit what someone typed by itself. A key sends it.
- **Don't** put a control next to Back that only does what Back does.

### Words

- **Do** write like a finished product: kind, plain, complete sentences. Nudge, don't order.
- **Do** make errors say what to do, not who's to blame.
- **Do** name who acted where it matters ("Done for you" vs "You").
- **Do** build everything English first; other languages are complete translations, images included.
- **Don't** put "…" on menu items, underline a back link, or strike through a done task.

### Visual

- **Do** pick one accent and give it one meaning.
- **Do** build on primitives that exist before writing new markup; extract a new primitive when one is
  missing. Generic parts are composed (parts, variants, slots), never configured with a growing list
  of props. (The composition model of shadcn/ui and Radix.)
- **Don't** use magic colours. Every colour is a token.
- **Don't** mix raised and flat in one family. One of many sits flat, one on its own is a key,
  floating gets a shadow.
- **Do** space a list so it groups: rows close, groups apart (the gap to the next group at least
  twice the gap to the next row). The title carries the weight; what's under it sits a step
  quieter. Space before lines. (Gestalt proximity. Klementine, 15 November 2026: Chat's rows sat
  as far apart as its groups, and the screen couldn't be scanned.)

### Motion

- **Do** give motion a meaning: where you came from, what just landed. Pointer moves animate; keyboard
  moves are instant.
- **Do** use a strong ease-out for anything that should land, and keep it short.
- **Do** morph a component between its states (and between size classes) instead of cutting, when the
  continuity tells you it's the same thing.
- **Don't** animate what people do a hundred times a day.

These motion rules are Emil Kowalski's, from his writing and his course (emilkowal.ski,
animations.dev); I apply them, I didn't invent them.

### Data and trust

- **Do** treat the person's data as theirs: export anytime, nothing sold, nothing done without a yes.
- **Do** make every API error carry a stable code next to its text; interfaces branch on the code,
  never on the prose.
- **Don't** change what current callers rely on. Add opt-in behaviour, move callers deliberately, then
  pin the contract with tests. (Hyrum's law: with enough users, every observable behaviour is
  depended on by somebody.)

### Process

- **Do** compare the build with the concept side by side at the same size, and fix what differs.
  When a concept exists, port it, don't rebuild it from parts.
- **Do** check every screen in a clickable prototype before anyone else sees it. A new kind of miss
  becomes a new rule with a test, not a note.
- **Do** design the UI first and build the engine to keep its promises. The design is more important
  than the engine.
- **Do** start small and grow what works. (Gall's law: a complex system that works evolved from a
  simple system that worked.)
- **Do** run a process by hand before you automate it. The manual round shows what the steps really
  are, where judgement is needed, and whether it's worth automating at all; automating a process you
  haven't run only repeats its mistakes faster. (Paul Graham, "Do Things That Don't Scale"; that
  automation magnifies whatever it's applied to, efficient or not, is usually credited to Bill Gates.)
  A default, not a law: when doing it by hand is the risk itself (a migration across thousands of
  rows, a step a slip makes dangerous), a dry run is the manual round.
- **Don't** turn something down because it wasn't made here. Before building a library, a service, a
  tool or a method of my own, look for one that exists and holds up; use it and credit it. Building
  my own needs a written reason. (The not-invented-here syndrome: in Ralph Katz and Thomas Allen's
  1982 study of 50 R&D teams, teams that had stayed together for years looked outside less and did
  worse.)
  A default, not a law: what the product is for, the part that is actually new, is mine to build and
  own, even when something off the shelf comes close (Joel Spolsky, "In Defense of
  Not-Invented-Here Syndrome").
- **Don't** call something done that hasn't been looked at in the browser, in every state.

---

## Sources

The rules behind these dos and don'ts, each with where it came from (a person, a study, a guideline,
or a finding), live in [`rules.md`](rules.md). A rule is a default: breaking one on purpose is
allowed when the break is written down.
