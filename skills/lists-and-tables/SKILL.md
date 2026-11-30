---
name: lists-and-tables
description: "Builds a set of things as a list or a table: what a row holds and what it opens, numbers that line up, sorting, choosing several rows, pages, a header that stays in view, and the states of a set (loading, failed, empty, no results). A table fits a phone by dropping columns or scrolls in a region of its own, never by squeezing. Ships tested base CSS, a small script and working examples to copy. Use when building or fixing a list, a table, a data grid, a feed, search results or an inbox, or their empty and loading screens; when a table is wider than a phone, a sticky header doesn't stick, numbers don't line up, words break in their middle, a row can't be opened in a new tab, a long name pushes a row apart, or when sorting, filtering, pages or choosing several rows are added."
license: MIT
---

# Lists and tables: a set of things

Most screens of an app show a set of things: tasks, messages, invoices, files. Each part of such
a screen has a settled answer, in Apple's and Material's lists, in the design systems' tables, in
the HTML table itself. An agent that derives it anew gets the first screenshot right and the rest
wrong: a phone, a name of 200 characters, a thousand rows, no rows.

So don't derive it. Decide five things, copy the base, and check it running. Write each answer
down.

This skill stands on `app-shell` (the frame) and `app-navigation` (the way to a row's page and
back). Their stylesheets are here too, so the examples run on their own.

**First look at what the project has.** Its own list, table, row or empty-state part comes before
this base, and so does a headless table library (TanStack Table is one) for the state of sorting,
filtering, pages and choosing. Then take from here what they don't give: the decisions, the traps
and the CSS.

## 1. Decide before any markup

### List, table or grid

By how a person reads the set:

| | A list | A table | A grid |
|---|---|---|---|
| Read | one thing at a time, by its name | down a column, one thing against another | by what each looks like |
| For | tasks, messages, files, people, results | invoices, orders, a report: three or more properties someone compares or sorts by | photos, covers |
| A row | a name, one line under it, one fact at its end | a cell per property, the name first | a picture and a name |

A grid has no base here. A table whose rows nobody compares is a list.

### What a row does

- **It opens its thing.** One link, on the row's name. In a list the whole row is that link's
  target; in a table the name's cell is.
- **At most one act on the row itself:** the one done most (a tick for done). It acts at once and
  offers Undo; a question is for what can't be undone. Everything else is on the thing's own page.
  A "more" menu at the row's end hides its acts, so it holds only what is rarely needed.
- **Choosing several rows** only where there is something to do with several at once. Then a
  checkbox on every row, one for all on the page, and a bar that says how many are chosen and
  holds the acts.
- **A gesture is never the only way** to an act. A swipe repeats what a control already does.

### How it is ordered and narrowed

- **The order it opens in, in words:** newest first, A to Z. Where no column's header shows it,
  the words stand beside the count.
- **Sorting:** in a table by a column's header, one column at a time. The first click gives the
  order wanted most (A to Z, newest, highest), the second reverses it. In a list, one control among
  the tools.
- **Narrowing:** a few fixed filters are a row of links; a search field comes first among the
  tools. With a filter on, the count says how many of how many.
- **All of it is in the address** (`app-navigation`): a filter or an order applied is a new entry
  in the history, each letter typed changes the current one.

### How a long set is shown

| | Pages | "Load more" | All at once |
|---|---|---|---|
| For | comparing, coming back to a place, needing the end: a table, a register | looking through one after another: a feed, a catalogue, results | a set that stays small: up to a few hundred rows |
| Its place | in the address (`?page=3`) | the number loaded is kept with the history entry | the scroll position |

Rows that load by themselves as the end comes near are only for alike things looked through
without a goal. Never above a footer, which then can't be reached, and never where someone looks
for one thing or compares.

### What each state says

| State | When | It shows |
|---|---|---|
| Loading | the rows are on their way, for longer than a second | rows of the real geometry, with bars for the words |
| Failed | the request for the set failed | what to do, and the control that does it |
| Empty | nothing is here yet | what will appear here, and the way to add the first |
| No results | a filter or a search is on and nothing matches | what was asked for, and the way to take it off |
| No access | this set isn't this person's to see | that, and who can change it |
| Data | otherwise | the rows |

Two more belong to a single row: **busy** while its own change is on its way, and **failed**,
with the way to try again, on the row. Never a banner for the page.

## 2. Copy the base

- `assets/lists-and-tables.css`: everything below. Load it after `assets/app-shell.css`.
- `assets/select.js`: "select all", the count and Shift-click, for a page without a framework.
- `assets/index.html`: a list in groups, with a filter, a row's own act and a failed row.
  `tasks-overdue.html` is its no results, `archive.html` an empty set, `loading.html` and
  `error.html` the other two states.
- `assets/invoices.html`: a table that fits its page, with rows to choose and pages.
- `assets/revenue.html`: a table wider than its room, sorted by its headers.

Open them at a phone's width and a desktop's. In an app:

- **A table that fits** marks the columns a phone has no room for (`set-minor`) and repeats what
  must still be seen on a line under the name (`set-under`). One column gives way to the others
  (`set-text`); numbers are `set-num`.
- **A table to compare across** stands in a workspace (`data-shell="workspace"`). Its region
  (`set-region`) is the part that scrolls, both ways, and the column that names the rows is held
  (`set-hold`).
- **The checkboxes and the bar** work without a script. In a framework the rest is the component's
  state: keep the markup and leave `select.js` out.

**Keep** every line marked `TRAP`. If one has to go, say which and why.

## 3. Two size classes

Shared: the rows, their order, the words, the states.

- **Compact.** A list's row is a name, one line under it and one short fact. A table is decided
  one of two ways, by what it is for:
  - **to find a row and open it:** the columns that tell the rows apart and the one number stay.
    The rest is dropped, and what must still be seen moves under the name. What remains fits 320
    pixels with its words whole.
  - **to compare across columns:** every column stays, the region scrolls sideways and the first
    column is held.

  Pages are Previous, "Page 2 of 7" and Next.
- **Regular.** A list is at most 48rem wide and a table 80rem, so a row's two ends stay in one
  glance. A table shows all its columns; pages show their numbers.
- **The set answers to the room it has, not to the window.** Beside a sidebar a table is still in
  its compact form in a window 950 pixels wide. The base's switch is at 45rem of room, a number
  for about seven columns: a table with more needs a higher one.

## 4. The traps

Check each on the running app. Each is a yes or a finding. `references/traps.md` has what you see
when it's wrong, why, the fix and its source.

1. **One link per row,** and in a list the whole row is its target. No click handler on the row,
   no link around other controls.
2. **A long name ends in an ellipsis** and the row's end stays where it was.
3. **Rows close, groups apart.** A group's heading stays in view while its rows pass.
4. **A row's act answers on the row:** busy, then done, or failed with the way to try again.
5. **The markup says what it is:** a list is a list, a table a `<table>` with a caption and
   header cells.
6. **Numbers stand at the trailing edge,** in digits of one width, with the same number of
   decimals and the unit in the header.
7. **Words stay whole.** One column gives way; a date and a number are one piece.
8. **A table never widens the page and is never squeezed.** On a phone it drops columns or
   scrolls in its region.
9. **The header stays in view,** and it sticks to whatever scrolls.
10. **A region that scrolls has a name and takes focus;** its held column has a ground of its
    own, a line at its edge and at most half the room.
11. **Sorting is on the header,** one column at a time, and says which way.
12. **A row's two ends stay in one glance:** a list and a table have a widest width.
13. **"Select all" has three states,** and the bar says how many are chosen.
14. **Pages fit a phone,** and a step that can't be taken keeps the focus.
15. **A long set comes back as it was:** the page, the rows loaded, the position.
16. **Empty is not no results.** Each state has its own words.
17. **Loading has the rows' geometry;** nothing moves when they arrive.
18. **Targets the size of a finger** around a checkbox; a hover only where a pointer can hover.

## 5. Check it running

- **Widths:** 320, 375, 760 (the compact form in a wide window), 1024, 1440. At each the page
  doesn't scroll sideways: `document.documentElement.scrollWidth` is no more than the window's
  width.
- **Content:** a name of 200 characters, a word of 50 letters, a number of nine digits, one row,
  no rows, a thousand rows.
- **Every state,** by forcing it: a slow request, a failed one, a filter that matches nothing.
- **Scrolling:** the header stays; in a region the first column stays too; a group's heading
  gives way to the next.
- **Keyboard only:** Tab through a row (its link, then its controls), scroll a region with the
  arrow keys, sort with Enter, and see where focus is after Next on the last page. Tab to a row
  that lies behind a header, a heading or a bar that stays: it comes out from under it.
- **A coarse pointer:** every checkbox and step is a target of 44 pixels.
- **Light and dark.**
- **What a desktop browser can't show:** what a screen reader says for the list and the table, a
  region scrolled by touch, the zoom of iOS into a search field. Check them on a device, or say
  that they are unchecked.

## 6. Report

1. List, table or grid, and what decided it.
2. What a row opens, its one act, and whether rows can be chosen.
3. The order it opens in, what sorts and narrows it, and how a long set is shown.
4. For a table: what it does on a phone, and why.
5. The traps that failed and what was fixed.
6. What is unchecked, and what only the user can decide.
