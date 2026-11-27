# The traps in a list and a table

The eighteen checks of SKILL.md, each with what you see when it's wrong, why it happens, the fix
and where the rule comes from. "Measured" is what the base did in Chromium on 27 November 2026;
no other browser was measured. Read the entry of a check that failed, or all of them before
building a table.

## 1. One link per row

- **You see:** a row that opens when clicked, but can't be opened in a new tab and shows no
  address. Or a click on the row's checkbox opens the row. Or the keyboard stops twice on a row,
  on two things that do the same.
- **Why:** a click handler on the row (`<tr onclick>`, `<li onclick>`), or one link wrapped around
  the whole row with a checkbox or a button inside it.
- **Fix:** one `<a href>`, on the row's name. In a list its `::after` covers the row
  (`.set-row .set-title::after`), so the whole row is the target and it is still one link, one stop
  of the Tab key and one name for a screen reader. The row's other controls are raised above it.
  The focus ring goes around the row. In a table the link fills the name's cell and the row is
  not a target: a cover over a `<tr>` needs `position: relative` on the row, which Safari honours
  only since version 27.
- **The price:** text under the cover can't be selected with the pointer, and a raised control
  leaves a hole in the target. A row whose text people copy keeps the link on the name alone.
- **Measured:** a point on the note or on the fact at the row's end hits the link; the centre of
  the tick hits the checkbox; "Try again" hits its button.
- **Source:** HTML Standard, the `a` element: no interactive content inside it, and a `button`
  and a `label` are interactive content. Heydon Pickering, "Cards", Inclusive Components (2018):
  the cover and its price. Adrian Roselli, "Block Links, Cards, Clickable Regions, Rows, Etc."
  (2020): the same, and a table row that is clickable as a whole as a pattern to avoid. Safari 27
  release notes (September 2026): `position: relative` on a table row.

## 2. A long name ends in an ellipsis

- **You see:** with a long title the time at the row's end is pushed off the screen, or the row
  grows to four lines and the list can't be scanned.
- **Why:** a flex child never shrinks below its text.
- **Fix:** `min-width: 0` on the part that holds the name, and the name on one line with an
  ellipsis. The fact at the row's end is short; if it isn't, it gets at most 45% of the row and an
  ellipsis of its own. When names share a long beginning, the ellipsis hides what tells them
  apart: give the name two lines (`-webkit-line-clamp: 2` with `display: -webkit-box` and
  `-webkit-box-orient: vertical`; no browser ships the unprefixed property). Text that needs more
  belongs on the thing's page.
- **Measured:** a name of 200 characters at 320 wide leaves the row at its height of 61px, with
  its end where it was.
- **Source:** Material 3, "Lists": a label of one line that may wrap or be cut, supporting text
  of one to three lines. Apple Human Interface Guidelines, "Lists and tables": keep a row's text
  short, and move long text to a detail view. MDN, `line-clamp`.

## 3. Rows close, groups apart

- **You see:** a group's heading sits as near to the rows above it as to its own, so the groups
  can't be told apart. Or the heading scrolls away and nobody knows which group the rows on
  screen belong to. Or a checkbox passes over a heading that stays, or a row takes the keyboard's
  focus while it is behind that heading.
- **Fix:** the space above a group is more than twice the space between two rows. Rows that have
  room need no lines between them. Each group is a `<section>` with its heading; the heading
  sticks under the frame's bar (`top: var(--shell-cover-top)`) for as long as its own rows are
  there, has a ground of its own, and lies above the rows' raised controls (`z-index: 2`). What
  can take focus in a row has `scroll-margin-top` of the heading's height.
- **Measured:** a link 20px below the bar, behind the heading, stayed hidden when it took focus;
  with the margin the page scrolls it to 20px below the heading.
- **Source:** the Gestalt law of proximity. Richard Rutter, "Web Typography: Designing Tables to
  be Read, Not Looked At" (A List Apart, 2017): as few lines as possible, and light. WCAG 2.2,
  2.4.11 Focus Not Obscured (Minimum), level AA: headers that stay are its usual cause.

## 4. A row's act answers on the row

- **You see:** a tick on one row puts a spinner over the whole list. A change that failed shows
  as a banner at the top of the page, far from the row. Every delete asks "Are you sure?". A done
  task is crossed out and can't be read any more. An act exists only as a swipe.
- **Fix:** the act happens at once. While its change is on the way the row is `aria-busy` and
  quieter, and the rest of the list stays usable. If it fails, the row says so where its note
  was, with the way to try again. What can be undone offers Undo instead of asking first. Done is
  quieter, never crossed out. A swipe only repeats what a control on the row or on the thing's
  page already does. More than one or two acts don't fit a row: the rest is on the thing's page.
- **Source:** Page Laubheimer, "Data Tables: Four Major User Tasks" (Nielsen Norman Group, 2022):
  acts on the row work for one or two, and acts hidden behind a hover or a general menu are hard
  to find. Angie Li, "Using Swipe to Trigger Contextual Actions" (Nielsen Norman Group, 2017): a
  swipe shows no sign of itself; confirm or offer Undo for what destroys. WCAG 2.2, 2.5.1 Pointer
  Gestures (level A) and 2.5.7 Dragging Movements (level AA): a gesture along a path, and a drag,
  each need a way with a single press. Material 3, "Lists": a swipe has another way beside it.

## 5. The markup says what it is

- **You see:** a screen reader reads a table as a run of words, with no column named for any
  cell. Or it doesn't say that a list is a list, nor how many things it holds.
- **Why:** `div`s arranged like a table. Or a list whose bullets were styled away: Safari then
  stops calling it a list, on purpose, unless it stands in a `<nav>`.
- **Fix:** a `<table>` with a `<caption>` (hidden with `set-hide` where the bar already shows
  it), `<th scope="col">` for each column and `<th scope="row">` for the cell that names the row.
  A column for checkboxes has a plain `<td>` in the header row, not an empty `<th>`. A list is a
  `<ul>` with `role="list"`.
- **Restacking a table by `display`** (rows as `block` or `grid`, to make cards on a phone) used
  to take the table's meaning away: in Safari until version 17, in Firefox until 113. Current
  browsers keep it, and have broken it again more than once. The base never does it.
- **Source:** W3C WAI, "Tables Tutorial": a caption, and `scope` on header cells, for WCAG 1.3.1
  Info and Relationships (level A). Scott O'Hara, "'Fixing' Lists" (2019, updated 2023), and
  WebKit bug 170179, where James Craig calls the behaviour deliberate; still so in February 2026.
  Adrian Roselli, "Tables, CSS Display Properties, and ARIA" (2018) and "It's Mid-2022 and
  Browsers (Mostly Safari) Still Break Accessibility via Display Properties" (2022, with notes
  to 2026).

## 6. Numbers stand at the trailing edge

- **You see:** 1,240.00 and 86.50 start at the same edge, so their decimal points don't stand
  under each other and no one can see which is larger. Or the digits have different widths and
  the column flickers from row to row.
- **Fix:** `set-num` on the cell and on its header: `text-align: end`, never wrapping. On the
  table `font-variant-numeric: tabular-nums`. The same number of decimals in every row of a
  column. The unit once, in the header ("Amount, €"), not in every cell. Text stays at the leading
  edge, with its header. A number nobody adds up or compares is text: a phone number, a postcode,
  an invoice's number. Dates in one format, so they line up as text.
- **Source:** GOV.UK Design System, "Table": numbers that are compared are aligned right. U.S.
  Web Design System, "Table": numerical data right, in digits of one width; not phone numbers,
  postcodes or dates. Richard Rutter (2017): text left, numbers right, a heading with its data,
  tabular lining figures. Material 2, "Data tables" (no longer maintained; Material 3 has no page
  for tables). `font-variant-numeric` is Baseline, widely available.

## 7. Words stay whole

- **You see:** "Overdu" and "e" on two lines in a status column, while the column beside it has
  room to spare. A date broken after its month.
- **Why:** the frame lets a long word break anywhere, so that nothing widens the page. With
  `overflow-wrap: anywhere` those breaks count toward the smallest width a column can have, so in
  a table every column's smallest width is a single letter. A browser that has to take width away
  then takes a little from each column.
- **Fix:** a cell wraps between words only (`overflow-wrap: break-word`, whose breaks don't count
  toward that width). A date and a number are one piece (`white-space: nowrap`). One column gives
  way to the others (`set-text`, `overflow-wrap: anywhere`): the one that may hold a long piece
  without a space, such as a name, an address or a file's name.
- **Measured:** seven columns in 767px. Before: "Overdue" cut in two, every date on two lines.
  After: every row on one line, but the one with the longest customer. With a word of 48 letters
  in the column that gives way, the page stays 320 wide; without that column marked, the same
  word made the page 618 wide.
- **Source:** MDN, `overflow-wrap`: the difference between `anywhere` and `break-word`.

## 8. A table never widens the page and is never squeezed

- **You see:** on a phone the whole page scrolls sideways. Or the table seems to fit, and every
  word in it is broken.
- **Why:** the desktop's columns were kept. Four short columns and a checkbox need about 390px;
  a phone has 320 to 375.
- **Fix:** decide per table what it is for.
  - **To compare across columns:** every column stays, and the table's region scrolls (traps 9
    and 10). This is the answer the sources give.
  - **To find a row and open it:** mark the columns a phone has no room for (`set-minor`). What
    must still be seen moves to a line under the name (`set-under`), which shows only where the
    columns are dropped. This one is the base's own answer, and its reason is the measurement
    above: such a table is read like a list on a phone, and a list's row is a name, a line under
    it and one fact. Everything dropped is on the row's page.

  Both answer to the room the set has, not to the window. The base drops columns below 45rem of
  room, a number for about seven columns: raise it for a table with more, until no row takes
  three lines.
- **Measured:** 320, 375, 760 and 900 wide: four columns, words whole, the page as wide as the
  window. 1024: seven columns, one row of two lines.
- **Source:** Amy Schade, "Mobile Tables: Comparisons and Other Data Tables" (Nielsen Norman
  Group, 2017): hold the column that names the rows, hold the header, let cut-off content show
  that there is more, let people choose which columns they see. WCAG 2.2, 1.4.10 Reflow (level
  AA): a data table may scroll both ways; its cells and what stands around it may not. Richard
  Rutter (2017): on a small screen a table that scrolls and can be read, or a simple table as a
  list.

## 9. The header stays in view

- **You see:** `position: sticky` on the header does nothing. Or the header sticks, but under the
  app's bar, where it can't be seen. Or it sticks and its line is gone, or the rows show through
  it. Or a row takes the keyboard's focus while it is behind the header.
- **Why:** something sticky sticks to the nearest ancestor that can scroll, even when that one
  isn't what scrolls. A wrapper with `overflow-x: auto` is such an ancestor, and its `overflow-y`
  becomes `auto` with it; since it never scrolls down, the header never sticks. A line of a table
  with collapsed borders belongs to the table, not to the cell that moves.
- **Fix:** in a page, no wrapper around the table, and `top: var(--shell-cover-top)`: the height
  of the frame's bar. A table that has to scroll sideways and hold its header stands in a
  workspace: its region scrolls both ways and the header sticks to the region's top (the token is
  0 inside it). Sticky on the header's cells, a ground on each, `border-collapse: separate`. What
  can take focus in a row has `scroll-margin-top` of the header's height.
- **Measured:** a page scrolled by 204px: the header's cells at 56px, the bar's lower edge. The
  same table inside a `div` with `overflow-x: auto`: the header at -47px, scrolled away. With
  `border-collapse: collapse` the stuck header had no line under it. A region scrolled by 300 and
  200: the header at the region's top, its corner above both.
- **Source:** MDN, `position`, the value `sticky`. CSS Overflow Module Level 3, section 3.1:
  `visible` computes to `auto` when the other direction scrolls. CSS Working Group, issue 3136,
  "Collapsed table borders don't follow sticky rows/cells when they stick": open since 2018, and
  browsers differ. Chrome for Developers, "TablesNG": `<thead>` and rows stick only since
  Chromium 91, header cells since 56. WCAG 2.2, 2.4.11 Focus Not Obscured (Minimum), level AA.

## 10. A region that scrolls has a name and takes focus

- **You see:** with a keyboard the table can't be scrolled sideways. Or the column that names the
  rows scrolls away, and the numbers that remain belong to nothing. Or that column is held, but
  the others show through it. Or a long name makes it as wide as the phone.
- **Why:** Chrome (since 132) and, by Adrian Roselli's account, Firefox let the keyboard into a
  region that scrolls and holds nothing else to focus. Safari doesn't.
- **Fix:** on the region `tabindex="0"`, and with it `role="region"` and `aria-labelledby` naming
  the table's caption, so that what takes focus says what it is. The column that names the rows
  is `set-hold`: sticky at the leading edge, with a ground of its own, a line at its edge, and at
  most 45% of the region or 16rem. The corner cell lies above the header's row and the held
  column. `overscroll-behavior-x: contain`, so a scroll that reaches the end doesn't go on as the
  browser's Back. The table itself is `width: max-content`: it may scroll, so it is as wide as
  its columns need.
- **Measured:** the arrow keys scroll the focused region both ways. A name of 200 characters in
  the held column wraps at 169px of 375. The cap is a `max-width` on a table cell, which Chromium
  honours; Firefox and Safari are unchecked.
- **Source:** Adrian Roselli, "Under-Engineered Responsive Tables" (2020, updated October 2026):
  the three attributes; his update says the role may no longer be required. axe-core, rule
  `scrollable-region-focusable`, for WCAG 2.1.1 Keyboard (level A). Chrome 132 release notes
  (January 2025), "Keyboard focusable scroll containers". WebKit bug 277290, open in November
  2026. Amy Schade (2017): hold the column that names the rows.

## 11. Sorting is on the header

- **You see:** nothing says which column the rows are sorted by, or every header carries an
  arrow. A header reacts to a click but not to the keyboard. On a phone the column the rows are
  sorted by is one of those that were dropped.
- **Fix:** a control inside the header cell (`set-sort`): a link where the order is in the
  address, a button where a script sorts in place. `aria-sort="ascending"` or `"descending"` on
  the `<th>` of the one column the set is sorted by, and on no other. Only that column shows its
  arrow; the others show a fainter one under the pointer or the focus. The caption says which
  headers sort. The first click gives the order wanted most, the second reverses it. A new order
  starts at the first page. The column the set opens sorted by is not one that a phone drops;
  otherwise the order stands in words beside the count.
- **Source:** WAI-ARIA 1.2, `aria-sort`: on a column's or a row's header, on one header of a
  table at a time. ARIA Authoring Practices Guide, "Sortable Table Example": a button inside the
  header cell, `aria-sort` on the sorted column only, and a caption that says the headers with
  buttons sort.

## 12. A row's two ends stay in one glance

- **You see:** on a wide screen a name at the left edge and its amount 1,400px to the right, with
  nothing between them to follow.
- **Fix:** a list is at most 48rem wide (`--set-list-width`), a table 80rem
  (`--set-table-width`). A table in a region is as wide as its columns need, never stretched.
- **Source:** Richard Rutter (2017): a table is as wide as its content, not as its page.

## 13. "Select all" has three states

- **You see:** the box for all rows is checked although one row was unticked. Nothing says how
  many rows are chosen. A part that was given the `hidden` attribute shows anyway. A click with
  Shift selects the text between two rows.
- **Why:** "some" is a third state, and it exists only as a property a script sets. And a
  `display` from the author's stylesheet beats `hidden`.
- **Fix:** `select.js` sets `checked` and `indeterminate` on the box for all, and writes the
  count into an `<output>`. The bar of acts appears with the first row chosen, at the lower edge
  and above the frame's own bar (`bottom: var(--shell-cover-bottom)`); Clear is the form's reset.
  "All" means all rows on this page: where the set has more, the bar offers the rest in words
  ("Select all 240"). `.set [hidden] { display: none !important; }`, and `user-select: none` on
  the checkbox's label.
- **On a phone** Apple's lists show the boxes only after "Edit" or "Select"; Material's show them
  in the row. The base shows them always. Where choosing is rare, put the column behind such a
  control, never behind a long press alone.
- **Measured:** one row chosen: the box mixed, "1 selected". A real click with Shift on the edge
  of a label five rows on: "6 selected", and no text selected. All: checked, "10 selected".
  Clear: none, and the bar gone. Without the script the rows' boxes, the bar and Clear work, and
  the box for all and the count stay hidden.
- **Source:** HTML Standard, the checkbox state: `indeterminate` is a property with no attribute.
  Page Laubheimer (2022): for acts on several records, a checkbox per record, one for all, and
  the controls above or below the table. Apple Human Interface Guidelines, "Lists and tables":
  on iOS an edit mode comes before choosing. Material 3, "Lists". `:has()` is Baseline, widely
  available since June 2026.

## 14. Pages fit a phone, and a step keeps the focus

- **You see:** the row of page numbers is wider than the phone and the page scrolls sideways. Or
  on the last page the keyboard's focus is gone after Next, and Tab starts again from the top.
- **Why:** a control that sets `disabled` on itself can't keep the focus that was on it. The
  browser then gives the focus to the page as a whole.
- **Fix:** with little room, Previous, "Page 2 of 7" and Next; the numbers from 34rem of room. A
  step that can't be taken is `aria-disabled="true"`, which says so and leaves it in the
  keyboard's reach. The whole is a `<nav>` with a name, the pages are a list, the current page's
  link carries `aria-current="page"`, and the page is in the address.
- **Measured:** the step without a page to go to takes focus. Under a coarse pointer both steps
  are 44px tall.
- **Source:** HTML Standard, "Processing model" of the event loop: when what has focus can no
  longer take it, the focus moves to the viewport; a control that becomes disabled is its
  example. MDN, `aria-disabled`: it changes what is said, not what can be focused. U.S. Web
  Design System, "Pagination": a `<nav>` with a name, a list, `aria-current="page"`. GOV.UK
  Design System, "Pagination": the same in its code.

## 15. A long set comes back as it was

- **You see:** after a look at one row and Back, the list is at its top, or on its first page.
  Or the footer can never be reached, because more rows arrive whenever it comes near. Or the
  browser's find doesn't find a row, because only the rows on screen exist.
- **Fix:** the page number in the address. With "Load more", the number of rows loaded is kept
  with the history entry and restored before the scroll position is (`app-navigation`, trap 3);
  the button is a button, and focus moves to the first new row. Rows load by themselves only in a
  feed that nobody looks things up in, and never above a footer. Before rendering only the rows
  on screen, try `content-visibility: auto` with `contain-intrinsic-size` on the rows: they stay
  in the page for the browser's find, for the Tab key and for a screen reader. A browser that
  doesn't know the property (Safari before 26) renders every row, as before.
- **Source:** Tim Neusesser, "Infinite Scrolling: When to Use It, When to Avoid It" (Nielsen
  Norman Group, 2022): for alike things looked through without a goal; not for finding one
  thing, comparing, or where a footer has to be reached. Hoa Loranger, "Infinite Scrolling Is Not
  for Every Website" (Nielsen Norman Group, 2014). Christian Holst, "Infinite Scrolling,
  Pagination Or 'Load More' Buttons? Usability Findings In eCommerce" (Smashing Magazine, 2016):
  in shops "Load more" did best for product lists and search results, with the place restored
  after Back; the Baymard Institute's findings of 2024 call pages workable too. GOV.UK Design
  System, "Pagination": no endless scroll, for the keyboard's sake. MDN, `content-visibility`.

## 16. Empty is not no results

- **You see:** a filter that matches nothing shows "No tasks yet. Add your first task", although
  there are eight. Or the place where the rows would be is blank. Or "No tasks yet" shows for a
  moment while the tasks are still loading.
- **Fix:** one screen per state, each with its own words, in the place of the rows:

  | State | Says | Offers |
  |---|---|---|
  | Empty | what will appear here | the way to add the first |
  | No results | what was asked for | the way to take the filter or the search off |
  | Failed | what to do | the control that tries again |
  | No access | that this set isn't this person's to see | who can change that |

  The tools stay above a state, so a filter can be changed where it was set. With a filter on,
  the count says "0 of 8"; it is a `role="status"`, so a change is read out. A failed set is
  `role="alert"`. Loading is never shown as empty.
- **Source:** Kate Kaplan, "Designing Empty States in Complex Applications: 3 Guidelines"
  (Nielsen Norman Group, 2021): an empty state says what the system is doing, teaches, and leads
  to the first task; no "no records" while content still loads. Apple, SwiftUI
  `ContentUnavailableView`: a view of its own for a search without results, beside the one for a
  list without items. WCAG 2.2, 4.1.3 Status Messages (level AA): the number of results after a
  search is its example. WAI-ARIA 1.2, the role `status`.

## 17. Loading has the rows' geometry

- **You see:** a spinner in the middle of the page, then rows that arrive and move everything.
  Or grey bars of another height than the rows that replace them. Or the bars flash for a tenth
  of a second.
- **Fix:** the row's own parts with a bar inside each (`set-bone`), so every line keeps its
  height. The bars are hidden from assistive tech (`aria-hidden`), one line with `role="status"`
  says what is loading, and the set is `aria-busy`. The bars move only for people who haven't
  asked for less motion. The tools above stay usable. A wait under a second shows nothing; one
  over ten seconds shows how far it is.
- **Measured:** `loading.html` beside `index.html`: every row 61px, the groups and the first row
  at the same heights.
- **Source:** Samhita Tankala, "Skeleton Screens 101" (Nielsen Norman Group, 2023): nothing for
  less than a second, a skeleton for a whole page that takes under ten, a spinner for a single
  part, a bar that shows progress beyond ten. WAI-ARIA 1.2, `aria-busy`.

## 18. Targets the size of a finger

- **You see:** a checkbox of 18px that a finger misses, and the miss opens the row. On a phone
  the ground of a hover stays on the last row touched.
- **Fix:** the checkbox stands in a `<label>` as large as `--shell-hit` (36px under a mouse, 44px
  under a finger), pulled outward by a negative margin so that the box, not its target, sits on
  the content's edge. Every hover stands in `@media (hover: hover)`.
- **Measured:** under a coarse pointer the row's checkbox, the box for all, Previous, Next and
  the row's link in a table are each 44px tall.
- **Source:** WCAG 2.2, 2.5.8 Target Size (Minimum), level AA: 24 by 24 CSS pixels at the least.
  Apple Human Interface Guidelines, "Buttons": a hit region of at least 44 by 44 points. Material
  3, "Accessibility": touch targets of at least 48 by 48dp.
