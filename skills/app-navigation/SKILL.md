---
name: app-navigation
description: "Builds the way between an app's screens: an address for every screen, Back that leads to the parent, a list beside the thing chosen from it on a wide window and one at a time on a phone, and where a person lands after each step. Ships tested base CSS, a small script and working examples to copy. Use when adding pages, a detail view, a list with its details, tabs within a page, Back or a path to an app; when Back leaves the app or does nothing, a reload loses the open item, a link can't be opened in a new tab, a list forgets its place, or two panes are squeezed onto a phone."
license: MIT
---

# App navigation: the way between screens

A person moves through an app in three ways: into something, back out of it, across to another
place. Each has a settled answer, in Android's navigation principles, in Apple's and Material's
bars and split views, and in the browser's own history. An agent that derives it anew breaks what
a quick look never tests: a reload, the browser's Back, a link opened in a new tab, a phone.

So don't derive it. Decide three things, copy the base, and check it running. Write each answer
down.

This skill stands on `app-shell`, the frame. Build that first. Its stylesheet is here too, as
`assets/app-shell.css`, so the examples run on their own.

## 1. Decide before any markup

### The map

Write the app down as a tree. At the top the places (the row or column of the frame). Under each,
what a person can go into. Beside every node, its address.

- **Every screen someone could want to come back to has an address:** a place, one thing's page,
  a tab within a page, a search with its filters. The test: reload, and you are where you were;
  send the address to someone, and they see what you saw.
- **A thing shown over its list** (a picture, a preview) is a screen like any other: it has an
  address, and Back closes it.
- **Not an address:** an open menu, a question that needs a yes, a half-typed field.
- **Not a new screen for every idea.** Before adding a node, look for the place that already
  holds it.

### Into, or beside

For each step from a list or a page to one thing:

| | A pushed page | A list beside its detail |
|---|---|---|
| For | going into one thing and staying there: a project, a settings group | choosing among many and looking at each in turn: mail, tickets, files, conversations |
| Regular | the page takes the content's place; Back, first in its bar, says where it leads | the list and the chosen thing side by side; no Back |
| Compact | the same page; Back is a key with a chevron | one at a time: the list, then the chosen thing with Back |
| Set | `shell-back` first in the bar | `data-shell="split"` on the frame, `shell-split` in the content |

### What a change does to the history

- **A new entry** for what a person takes for a new view: another page, another thing, a filter
  or a sort order applied, a search sent off. Back undoes it.
- **The same entry, changed** for what happens inside a view: each letter of a search while it is
  typed, more rows loaded, a section opened.
- Both are in the address. The difference is only what Back does. In doubt, ask what a person
  expects to see after Back, and make that the entry before this one.

## 2. Copy the base

- `assets/app-navigation.css`: Back, and the list beside its detail. Load it after
  `assets/app-shell.css`.
- `assets/back.js`: makes Back a real step back when the parent is the page you came from.
- `assets/index.html` with `message-1.html` to `message-3.html`: a list beside its detail.
  `assets/settings.html` with `settings-notifications.html`: a pushed page. Open them, at a
  phone's width and a desktop's.
- `assets/example.css` is the examples' own rows and text. It is not part of the base.

The HTML files are what a router renders for each address. In an app:

- **The list stays mounted while the chosen thing changes:** a layout around the thing's route,
  not a part of its page. Then the list keeps its scroll position and its focus.
- **`data-open` on the split follows the address:** set while something is chosen.
- **Back is a link** to the parent. Where the router knows the page a person came from (SvelteKit:
  `from` in `afterNavigate`), let it do what `back.js` does and leave the script out. Never both.

**Keep** every line marked `TRAP`. If one has to go, say which and why.

## 3. Two size classes

Shared: the addresses, where Back leads, the words.

- **Compact.** One pane. Back is a key of 44px with a chevron; its name for assistive tech says
  where it leads ("Back to Inbox").
- **Regular.** Back says where it leads in words, before the title, in one row with it. A list
  shows beside its detail once the content is 40rem wide. While nothing is chosen, the detail's
  pane says what will appear there.
- **The two panes answer to the content's width, not the window's.** Beside a sidebar the window
  is wide long before the content is. Between 600px and about 840px a list and its detail still
  show one at a time.

## 4. The traps

Check each on the running app. Each is a yes or a finding. `references/traps.md` has what you see
when it's wrong, why, the fix and its source.

1. **Every screen reloads to itself.**
2. **Back in the bar leads to the parent,** also for someone who arrived there directly.
3. **The browser's Back returns to where you were:** the same scroll position, the same filters.
4. **A link is a link:** it opens in a new tab and shows its address.
5. **A new page starts at its top,** with its own title in the tab and focus at its start.
6. **A new view adds to the history; what happens inside a view doesn't.**
7. **One pane on a phone,** never two squeezed side by side, and never an empty detail.
8. **No Back where the list is in view.**
9. **The list stays put** when another thing is chosen, and marks the one that is open.
10. **The place stays marked** on every page inside it.
11. **One title per screen:** the thing when one is open, the place otherwise.
12. **Gone is a state:** an address whose thing no longer exists says so inside the frame, with
    the way back.
13. **Back and the title share one row;** the page's own actions sit at its end.
14. **The same places, in the same order, on every screen.**

## 5. Check it running

For every screen, not only the first:

- **Reload it.** Open its address in a new window. Use the browser's Back and Forward through a
  path of several steps, and watch the scroll position.
- **Arrive directly** at a page two levels down, then use Back in the bar.
- **Widths:** 375, 599, 600, 760 (one pane in a wide window), 1024, 1440. Drag the window across
  the point where the second pane appears while something is open: it stays open.
- **Keyboard only:** follow a link, see where focus is, and reach Back.
- **What a desktop browser can't show:** the swipe from the edge on iOS and Android's back gesture.
  Check them on a device, or say that they are unchecked.

## 6. Report

1. The map: places, what is under each, the address of each.
2. For each step into something: pushed page or list beside detail, and why.
3. What changes the history and what only the address.
4. The traps that failed and what was fixed.
5. What is unchecked, and what only the user can decide.
