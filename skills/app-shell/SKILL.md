---
name: app-shell
description: "Builds the frame of an app: where the places to go, the bar with the title and the content sit, which of them scrolls, and how the frame changes between a phone and a tablet or desktop. Ships tested base CSS and markup to copy instead of deriving a layout from scratch. Use when starting an app, a dashboard or an admin tool, when adding a sidebar, a top bar or a bottom tab bar, when a layout has two scrollbars, a sidebar that scrolls away, content under a bar, a page that scrolls sideways or jumps on a phone, or when the user says a layout looks or feels wrong."
license: MIT
---

# App shell: the frame of an app

The frame is the same in almost every app: places to go, a bar with the title, the content. It is
written down only in pieces (Material, Apple's guidelines, WCAG, the CSS specifications), so an
agent that derives it anew gets one of a dozen known details wrong. Each of them shows only at
some width, with some length of content or on a real phone, which is why it passes a quick look.

So don't derive it. Decide three things, copy the base, change what is the project's, and check
it running. Write each answer down.

## 1. Decide before any markup

### Page or workspace: what scrolls

Everything else hangs on this.

| | Page | Workspace |
|---|---|---|
| What scrolls | the document | one part of the content; the window stays |
| For | what is read from top to bottom: a list, a dashboard, settings, a form, one thing's page | a conversation, a map, a canvas, an editor, two panes side by side |
| What it gives | the least to get wrong: nothing in it needs a height. On a phone the browser's own bars move away as the page scrolls, and on iOS a tap on the status bar returns to the top | a field or a toolbar that stays at the lower edge; parts that scroll apart |
| Set | `data-shell="page"` | `data-shell="workspace"`, and `shell-scroll` on the part that scrolls |

Default to a page. Take a workspace only when one part of the screen has to stay while another
scrolls. Never mix them: a window that scrolls around a box that also scrolls is the most common
fault in a generated layout.

One screen is both, by width: two panes side by side that are a single pane on a phone, such as
a list beside the thing chosen from it. Set `data-shell="split"`. From 600px it is a workspace,
so each pane scrolls on its own; below, one pane shows at a time and it is a page. The panes and
the way between them are the skill `app-navigation`.

### The places

List the top-level places in order, each with one or two words and a glyph. The same list is the
row at the lower edge on a phone and the column on the side from 600px: same places, same order,
same words.

- Three to five fit the row, and fewer are easier to take in. With more, the rest need a home on
  the phone: a last place that lists them, or a drawer from the project's component library.
- Don't put all the places behind a menu button when they fit. Hidden navigation is found about
  half as often.
- What the sidebar holds beyond the places (an account, a search) needs a home on the phone too.
  Decide where before building the sidebar.

### The title

One per screen, in the bar, as the `h1`. It names the place or the thing on screen, never the app.
Don't repeat it as a heading at the top of the content.

## 2. Copy the base

- `assets/app-shell.css`: the frame, about 450 lines with its comments. Copy it whole.
- `assets/page.html` and `assets/workspace.html`: the markup of each kind, working. Open them.

**Change:** the tokens at the top (map each to a colour or size the project already has; never add
a new value), the places and their glyphs, the content. Where the project has a component library,
its buttons and links go inside; the shell's classes stay on the frame.

**Keep:** every line marked `TRAP`. Each is there because leaving it out breaks something a quick
look doesn't show. If one has to go, say which and why.

**In a utility-class project** port the declarations one for one; don't rebuild the layout from
the class names you remember. `references/traps.md` names the usual class for each.

The base is a starting frame, not a look. It uses the system's colours and font so that it shows
nothing of its own. The project's design system decides the look.

## 3. Two size classes

| | Compact, below 600px | Regular, from 600px |
|---|---|---|
| The places | a row at the lower edge, glyph over name | a column on the side, glyph beside name |
| The bar | the title and one or two actions | the title and the page's actions |
| Side margin | 16px | 32px |

Shared by both: the places with their order and words, the title, what every action does.

- **The switch is a width, 600px,** where Material's compact range ends. A tablet held upright is
  regular. The query is in `em`, so a larger text size in the browser reaches the compact frame
  sooner.
- **Density follows the pointer, not the width.** A row or a button is 36px under a mouse and 44px
  under a finger (`pointer: coarse`). A touch tablet is regular and still gets 44px; a narrow
  desktop window is compact and doesn't.
- **A phone may do less on purpose.** Decide what the compact frame leaves out; don't squeeze the
  regular one into a column.

## 4. The traps

Check each one on the running page. Each is a yes or a finding. `references/traps.md` has, for
each, what you see when it's wrong, why, the fix and its source.

1. **One scroller.** In every state exactly one thing scrolls up and down under the pointer.
2. **The sidebar stays** while a long page scrolls.
3. **Nothing under a bar.** The last line of content ends above the row of places, and a jump to an
   anchor or a Tab into the content lands below the top bar.
4. **Heights in `svh` or `dvh`, never `vh`.**
5. **Nothing scrolls sideways** at 320px wide, with a long word, a long title and a wide table in
   the content.
6. **The title gives way:** it ends in an ellipsis before it pushes an action off the bar.
7. **Sticky parts stick:** no ancestor of a sticky bar has `overflow` set.
8. **The frame holds still** between a short page and a long one.
9. **Where you are is marked** at a glance, with `aria-current="page"`, not by a slightly lighter
   grey.
10. **A finger gets 44px,** and nothing keeps its hover look after a tap.
11. **Tab starts at the skip link,** then the places, the bar, the content.
12. **The edges line up:** title, content and the glyph of the last action share one left and one
    right edge, and the first place sits on the bar's line.
13. **The frame clears the device:** the notch, the home indicator, a rounded corner.
14. **A field at the lower edge stays above the keyboard** (workspace only).

## 5. Check it running

Never from the code. Open the page.

- **Widths:** 320, 375, 599, 600, 768, 1024, 1440. At each: a short page and a long one, light and
  dark.
- **Content:** the longest title, a long unbroken word, no places selected, the most places.
- **Input:** keyboard only (Tab through it); a touch device or `pointer: coarse` emulation; the
  browser zoomed to 400%.
- **What a desktop browser can't show:** safe areas, the on-screen keyboard, a phone browser's
  moving bars. Check them on a device or a simulator, or say that they are unchecked.

## 6. Report

1. Page or workspace, and the reason in one sentence.
2. The places, in order, and where anything beyond five went.
3. Which `TRAP` lines were changed or dropped, and why. Usually none.
4. The traps that failed and what was fixed.
5. What is unchecked, and what only the user can decide.
