---
name: api-shape
description: "Shapes the API of code that others build on: a shared component, a family of components, a hook or a small library. It follows two models: shadcn's modular parts (small units the caller composes, one folder each, code that lives in the project) and TanStack's written-out logic (no markup, one object of named options, features that are registered, state the caller can read and own). Use when creating or changing a shared component, hook, utility or library, or a registry of them; when a component collects props like title, icon, actionLabel or showFooter, or booleans that can contradict each other; when logic and markup are welded together; when a caller can't read or set a piece of state; when arguments are passed by position; before publishing a package."
license: MIT
---

# API shape: what others build on

The moment a piece of code is used by someone other than its author (another screen, another
person, another agent), its shape is a promise. Two families of libraries are this skill's models
for that shape: shadcn/ui and shadcn-svelte for how a thing is cut into modules, and TanStack for
how much of it is written out at the call site.

An agent left alone builds the opposite: one component with a prop for every idea, and logic that
does things nobody asked for. So don't invent a shape. Decide six things, follow the two models,
and check the result from the caller's side. Write each answer down.

**First look at what exists.** The project's own part comes before a new one. A library that
already does it comes before your own: where the project builds on shadcn, on Base UI, Radix or
Bits UI, or on TanStack, use that, and load that library's own skill (`shadcn`, `shadcn-svelte`,
the skills TanStack Table and Router ship inside their npm packages). This skill is for the part
that is yours to build.

Then say how far it reaches. A generic part (a button, a field, a dialog) is shared from its first
use: it is never written out at the one place that needed it. A part that belongs to one feature
stays beside that feature until a second place needs it.

## 1. Decide before any code

### Seen, logic, or both

| | Seen only | Logic only | Both |
|---|---|---|---|
| Such as | a card, a badge, a row, a toolbar | choosing rows, the steps of a flow, a request and its cache | a data table, a combobox, a date picker |
| Its shape | parts the caller composes (section 2) | a core that renders nothing (section 3) | two layers: the core, and parts that render what it works out |

A thing that is both is never one component with a prop for each feature.

### What the caller writes out

List what the unit would decide by itself: its features, its defaults, where its data comes
from. For each, the caller either writes it at the call site or can read there that it was left
to the default. Nothing happens that the call site doesn't show.

### Who owns each piece of state

Name the pieces: what is open, what is chosen, the order, the page. Each has one owner, and the
caller chooses it: the unit (it may be told where to start), or the caller (it gives the current
value and is told every change). Every piece can be read from outside, whoever owns it.

### The closed sets

What comes in a few fixed kinds is one prop with a closed list of values: `variant`, `size`. One
prop per question, and never two booleans that can both be true. Everything else the caller puts
in as children. A kind is named after how it looks or how heavy it is, not after what it means in
one app: `overdue` belongs to the app's own wrapper around the part.

### Who says the words

A generic part has a few words of its own: Close, Previous, "No results". Either the part says
them itself, from its own place in the translations, or it has none and the caller passes every
one. Choose once for the whole library. Mixed, some words are forgotten and some can't be changed.

### What is promised

- **One word per thing.** The names of the library the project builds on are the names here:
  `value`, `defaultValue` and `onValueChange` beside Bits UI or Radix; `state`, `initialState` and
  `on…Change` beside TanStack. A callback of your own never reuses the name of a DOM event.
- **What callers already see stays.** A new behaviour is a new option that callers choose. A
  default that changes breaks everyone who relied on it.
- **An error has a name** that code can branch on, beside its sentence.
- **Tests hold the promise:** one per thing a caller may rely on.

## 2. Modular: the shadcn model

`references/modular.md` has the model in shadcn's own terms, the checked code in React and in
Svelte 5, and the traps of this half. The long form of this half is components.build, by Hayden
Bleasel and shadcn, with its skill `building-components`. In short:

- **A part is one element.** It takes that element's own props, merges the caller's class last,
  passes everything else through and gives its element to whoever asks for it.
- **A family is several parts** the caller arranges: a root, and a part for each place something
  can go. No part switches another one on or off.
- **Each part names itself** on its element (`data-slot`), and says its kind and its state there
  too (`data-variant`, `data-state`), so it can be styled from outside without a prop for it.
- **One folder per unit,** with an index that exports its parts and its kinds. A unit can be
  taken alone, and its code lives in the project that uses it.
- **Behaviour comes from a primitive underneath** (Base UI, Radix, Bits UI). A part styles and
  names; it writes no focus handling of its own.
- **The root's doc shows the family composed,** once, as the caller would write it.

## 3. Written out: the TanStack model

`references/written-out.md` has the model in the words of TanStack's own packages, a unit of
logic built the same way with its tests, and the traps of this half. In short:

- **The core renders nothing.** It returns state, questions and acts. The markup is the
  caller's.
- **One argument: an object with named keys.** Also for the options of a single act.
- **A feature is something the caller passes.** What isn't passed doesn't exist: no method, no
  state, no type, no code in the bundle.
- **One owner per piece of state,** as decided above; a change is a value or a function of the
  value before.
- **Types follow from what was written.** The caller fills in no type by hand, and a wrong name
  fails to compile.
- **The core knows no framework.** An adapter of a few lines holds the state the framework's
  way.
- **The short form is the app's.** Where the long form repeats, the app fixes its own defaults
  once in its own code. The library stays written out.

## 4. The traps

Check each on the code. Each is a yes or a finding.

1. **A prop per idea:** `title`, `icon`, `actionLabel`, `onAction`, `showFooter`. A part is
   missing.
2. **Booleans that can contradict:** `primary` and `danger`, `compact` and `large`.
3. **A part that swallows its element:** no `class`, no other attribute, no way to its element.
4. **Styling through props:** `titleClassName`, `iconColor`, where a name on the part would do.
5. **A wrapper around a wrapper** that passes on half of what the library under it takes.
6. **An app's meaning in a generic part:** `variant="overdue"`.
7. **A unit that can't be taken alone,** or five units in one file.
8. **Logic welded to markup:** `<DataTable sortable filterable paginated />`.
9. **State nobody can reach,** or one value kept in two places.
10. **Arguments by position,** and a bare `true` among them.
11. **Things that happen unasked:** a feature that is on unless switched off, a setting read from
    a global, work done because a file was imported.
12. **Types the caller has to write,** or `any` at the edge.
13. **The framework inside the core.**
14. **Two words for one thing:** `open`, `isOpen` and `visible`; `onChange` and `onValueChange`.
15. **A default changed under its callers.**
16. **No example of the whole,** composed as a caller would write it.

## 5. Check it from the caller's side

- **Write the call site first,** before the unit: the example that will stand in its doc. If it
  reads badly, the shape is wrong.
- **The next idea:** put a badge beside the title, a second action in the header, a link where
  the title's text is. None of them touches the unit.
- **Every piece of state:** read it from outside, set it, reset it, and refuse a change.
- **Leave a feature out** and build: its code is gone from the bundle.
- **A wrong name** (a column, a kind, a key) fails to compile at the call site, and the right one
  needed no type written by hand.
- **Count the props** of each part. More than its element's own, its kinds and its state means a
  part is missing.
- **Run the logic without rendering anything:** its tests need no framework.

## 6. Report

1. What existed already, and why this is built anyway.
2. Seen, logic or both, and the layers that follow.
3. The pieces of state, each with its owner.
4. The kinds, and who says the words.
5. The call site, as a caller writes it.
6. The traps that failed and what was changed.
7. What is promised to callers, and which test holds each promise.
