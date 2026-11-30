---
name: screen-sense
description: "Checks that a screen makes sense before judging how it looks, and exhausts every user path on it (CRUD and every action a person can take, MECE). Use when designing or reviewing any screen, mock, prototype, flow or marketing render of a product (the app, the website's phone, a deck slide of the app): does it tell one story for its moment, does every element earn its place, does anything contradict the rest or the live context, do input and answer look different. Then runs the design lenses (Jobs, Ive and Rams, Markkula, Nielsen Norman Group, Growth.Design). Use when the user asks 'does this make sense', 'would Jobs / Ive / Rams / NN/g / growth.design like this', before calling screens done, or calls /screen-sense."
license: MIT
---

# Screen sense: does this screen make sense right now?

A screen can look finished and still say nothing coherent. Origin (2026-10-31, klementine.net's
phone): the stage said "Coffee with Anna in 40 minutes. There's time to call the dentist first."
while the card under it said "Pay the utilities, due Friday": two different "one things" on one
screen. The list showed "12:30 Lunch" while the status bar showed the visitor's real clock (1:44).
A new capture landed on the stack of "what matters today" just because it was new. What you typed
looked like what the product answered. Every one of these looked good. None of them made sense.

Logic comes before looks: run 1 to 4 before any lens in 5. Step 2, every user path, matters most:
most screens that "don't make sense" were drawn as displays, with no thought for what a person does
next.

Look at the real thing, never a description of it: screenshots at phone and desktop width, every
state the screen has. Write things down; a check done in your head gets skipped. Use it the way
a person does, not a lab: a real wheel or trackpad (bursts of ticks, reading pauses, a stop
mid-way, scrolling back), taps and holds, a standard window; set scroll positions and seeks to a
time hide exactly the pacing problems people feel.

**The rule register and the decisions:** two lists, where the project keeps them (its own
instructions say where; if it has neither, propose starting them). The register holds general
design rules, true for any product, each with its source (NN/g, Apple HIG, WCAG, Rams,
Growth.Design, a finding that was tested). The decisions hold what was decided for this product
itself, with the date and why. Check the screen against both. Whenever a rule is adopted, add it to
the register; whenever a product decision is made, add it to the decisions, naming the rule it
applies. Never put a product decision in the register, never add a rule without a source, and never
invent a citation.

## 1. The moment (write it first)

- **Who, when, after what.** The person, the time of day, what just happened (opened the app in
  the morning; just typed something; came back after a week).
- **The one job.** What they came to this screen for, in one sentence.
- **The answer in 3 seconds.** What must they know after a glance? If you can't name it, the
  screen has no centre yet; fix that before anything else.

## 2. Every user path, exhausted (the most important step)

A screen that only displays is half designed. For every element on the screen and every state
the screen can be in, list everything a person can do, MECE: the actions never overlap and
together leave nothing out. Write it as a table: element · action · how (the visible way, then
any gesture shortcut) · what it leads to · how to undo it. An action without a visible way in is
a finding. A gesture alone (swipe, long press) is never the only way; it's a shortcut to
something also reachable by a tap.

For each thing on screen (an item, a card, a suggestion, a plan, a message), check at least:

- **Create:** how a new one comes in, from here and from elsewhere.
- **Read:** how to see all of it (its own page), and where it lives when it's not on this screen.
- **Update:** change each part of it (title, time, place, person, list); move it; reorder it.
- **Delete:** remove it, and how to get it back (Undo, or a place where removed things wait).
- **The domain's own verbs:** done (and not done again), later or snooze (to when?), accept or
  decline a suggestion ("not now", "not this", "never suggest this"), answer a question, replan
  (when a step is missed or a date moves), discard a draft, cancel something in progress, share or
  hand it over, open its source (the email it came from).
- **Exits from every state:** cancel, back, close, what happens to unfinished work when you leave
  (kept as a draft, saved, discarded with Undo), and where you land.
- **What changes elsewhere:** after each action, which other screens show it differently (Today,
  the item's home, the done set, a count), so they never disagree.

Then walk the paths end to end: from each entry, every branch until the person is back somewhere
calm. A dead end (a state with no way out, or an item nobody can change) is a finding. Where the
codebase has a completeness checklist (a `feature-complete` skill, ux-craft's CRUD table), run
it too.

**Solving the gaps: patterns that hold.**

- **Every thing has its own page.** A tap on anything opens it whole: read all of it, change
  every part, delete, done, later, its source. The page is the visible home of every action;
  everything else is a shortcut to it.
- **One visible main action per row** (the tick circle for a task, the time for a reminder); the
  rest on its page or in a menu. Swipes and long presses repeat what the page offers, never more.
- **One vocabulary everywhere:** the same words in the same places (Done, Later, Change, Remove,
  Open source) on Today, in lists and on cards.
- **Change in place:** tap the time to change the time, the list to change the list. Anything
  changeable by tap is also changeable by saying it.
- **Reversible: do it, then Undo.** Ask first only for what can't be undone or reaches other
  people or money (send, pay, share, delete for good). Confirmations people see every time get
  tapped through unread.
- **Later means a time:** offer the day's real moments ("After your coffee", "Tonight",
  "Tomorrow morning", "Pick a time"), never a bare "later".
- **Suggestions have two ways out:** "Not now" (another moment) and "Not this" (drop it); accepting
  is the main action; changing it first is always possible.
- **Replanning is a proposal:** when a date moves or a step is missed, the reworked plan comes
  back as one card that needs a yes; saying "push it a week" does the same.
- **With an assistant, input is words:** don't add a form control for what a person can just say
  ("also book a cleaner before moving day" adds a step; "Friday instead" moves a time). The one
  input (the bar) does it; direct edits in place are only for quick fixes of what's shown.
- **Every date says where it comes from:** a plan hangs on one date the person gave (or the
  assistant asks for it once), the card says so ("Moving day in 3 months, as you said"), and changing that date
  moves the rest. Dates nobody gave are invented; check them against real rules (a notice period).
- **Nothing typed is lost:** leaving mid-input keeps a draft; discarding is a choice, with Undo.
- **Waiting looks like the result:** while something loads, show the shape it will have (a ghost
  of the card), then fill it in place, no spinner and no jump.

**What the lenses ask of actions:** Jobs: the obvious next thing is right there, touched
directly, no manual. Ive and Rams: what looks tappable is tappable, the fewest controls, every
detail resolved (undo, drafts, errors). Nielsen Norman Group: user control and freedom (undo,
cancel, a way out of every state), visible paths (no action only in a gesture), consistency
(same action, same place), error prevention (confirm only the irreversible). Growth.Design: the
main path without friction (good defaults, one tap), friction only where it protects, feedback
after every action, reversibility to lower the fear of acting.

## The basics checklist (every render, before anyone sees it)

Run it on your own work too, every time, before showing it. Each line is a yes or a finding.

1. **A way out of every state, visible:** every layer, sheet, overlay or mode has a close you
   can see (an overlay: × at the top left; the system back too); never only a gesture, and no
   swipe down on anything whose content scrolls.
2. **Every change between two screens is a real path, shown:** a tap, a hold, "Done", a tab;
   never a cut from one state to an unrelated one. In a demo, show the touch (a fingertip) and
   return to where the person was.
3. **Every action visible:** no action only in a swipe or a long press; the main action is the
   most visible one; one primary per view.
4. **Input never looks like output;** what's being typed or said looks like a draft.
5. **Every element readable:** contrast 4.5:1 for text (3:1 large), nothing under a glow, a halo
   or the edge; tap targets at least 44 pt; enough room between neighbours (text clear of a
   button's halo).
6. **Every state exists:** empty, loading or working (the shape of the result), error (in full
   contrast, with what to do), done.
7. **Every date and number says where it comes from,** and agrees with the clock on screen.
8. **One story per screen;** two "one things" is a finding.
9. **Same words, same places** for the same action everywhere.
10. **Nothing decided without a way back:** Undo for what happened, a yes for what's big.
11. **The squint test passes:** blur your eyes and the one thing still stands out; type in 2 to
    3 sizes and 2 weights, hierarchy by size and weight before colour; colour mostly neutral,
    one accent for action, colour only for meaning, always tokens.
12. **Spacing and alignment hold:** one spacing scale, more room between groups than inside
    them (space instead of extra borders and boxes), every edge on the grid.
13. **Every interactive element has all its states:** hover, focus-visible, pressed, disabled,
    busy; a response within 100 ms; motion 150 to 250 ms, ease-out, interruptible, and off
    under reduced motion.
14. **It survives extremes:** 0, 1 and 10,000 items; the longest real word (German, after
    translation, ~30% longer); a missing image or avatar; the narrowest width, light and dark,
    a slow network; keyboard only.
15. **It's built from the primitives:** no hand-rolled input, button, spinner, dialog or badge
    where `components/ui/` has one; no hardcoded strings or hex.

## 3. The story check (every element, one line each)

Make an inventory: each element on the screen, what it says, why it's here, why now. Then check:

- **One story.** Do the parts agree? The headline, the card and the list point at the same "now"
  (the sentence is the moment, the card is the one thing it points to, the list is what comes
  after). Two "one things" on one screen is a finding.
- **No contradiction with the live context.** A real clock and absolute times in the content; a
  greeting for the morning above evening plans; "Just now" on something old; a weekday with the
  wrong date. Prefer relative or day-level time when the clock is live.
- **Sets that never overlap and leave nothing out (MECE).** Forward-looking things (now, next,
  needs your yes) and backward-looking things (done for you, what you added) live in different
  places. Every item has exactly one home.
- **Input never looks like output.** What the person typed is plain and theirs; what the product
  answers is marked as its own (a card, a mark, a colour). Same type in the same place is a finding.
- **Nothing lands where it doesn't belong.** New isn't the same as relevant. A capture goes to
  its home; it shows "today" only if it matters today.
- **Nothing happens before the person says so.** Anything the product decides (a time, a list, a
  plan) shows first as a proposal with a way to change it.
- **Plausible data.** Names, times, amounts a real day would have; the same people and story
  across screens (Mia's gift idea, then her birthday reminder, not three unrelated people).
- **Every element earns its place.** Would anyone miss it if it were gone? Empty by design (calm,
  one thing) is fine; empty by accident (half a screen of nothing under one card) reads as broken.
- **No false affordances.** Underlines that aren't links, buttons that aren't buttons, a "See all"
  with nothing behind it.
- **Repetition across screens.** In a sequence (scroll story, onboarding, deck), the thing that
  changes must be visible at a glance; five near-identical screens hide the point.

## 4. Other moments and states

The same screen at other times: morning and night, a first day with nothing in it, a busy day, an
empty set, right after an action, loading, error, offline. It must still make sense in each, and
each state the product has must exist (loading, error, empty, data, plus no-results and per-row
states where they apply).

## 5. The lenses (only after 1 to 4)

Say what each asks, in your own words. Never put invented quotes in a real person's mouth.

- **Jobs:** the product is shown doing the thing; the moment that matters is big enough to see
  from across the room; one idea per screen.
- **Ive and Rams:** as little design as possible; honest (no fake states, no decoration that
  misleads); one material, one voice per role; the details resolved, not just the hero.
- **Markkula** (run `/mike` for marketing work): empathy (starts from the person's life), focus
  (one message), impute (every detail says "finished and cared for").
- **Nielsen Norman Group:** the ten heuristics: visibility of system status; match with the real
  world; user control and freedom (cancel, undo, change); consistency; error prevention;
  recognition rather than recall; flexibility; aesthetic and minimalist design; recognising and
  recovering from errors; help. Plus reading: contrast (4.5:1 for body text, 3:1 for large),
  scannability (lists scan better than stacks), discoverability (hidden content gets missed).
- **Growth.Design:** time to value (the aha moment early); labor illusion (show the work briefly);
  Hick's law (few choices, one primary); goal gradient (show progress); peak-end (end on the
  best moment); reversibility lowers anxiety; social proof only when it's real.

## 6. Report

1. **Verdict first,** one sentence.
2. **The path table** (step 2), with every gap marked.
3. **Findings, most important first,** logic before looks. Each: the element, what's wrong, the
   concrete fix (the new words, the new place, the cut). Request every change directly; never
   "nit", "optional" or "nice to have": worth changing, or left out.
4. **What only the user decides** (a product choice, a promise they must keep, a fact like which
   platforms ship).
5. **When the right answer is a product choice, render versions:** side by side, same data, on
   one axis that runs from one end to the other (e.g. "how much of the day shows at rest": stack /
   stage first / one card + list / list only), each with one line on what it does and what the
   lenses say, and a recommendation.
6. **What to keep,** so a fix doesn't lose it.
