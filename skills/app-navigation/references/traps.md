# The traps on the way between screens

The fourteen checks of SKILL.md, each with what you see when it's wrong, why it happens, the fix
and where the rule comes from. Read the entry of a check that failed, or all of them before
building navigation into an app with a client-side router.

## 1. Every screen reloads to itself

- **You see:** a reload throws you back to the start. A thing you had open is closed, the tab you
  were on is the first one again, the search is empty.
- **Why:** what is open lives only in memory: a variable, a store, a component's state.
- **Fix:** put it in the address. The thing in the path (`/inbox/42`), the adjustments in the
  query (`?tab=sent&q=invoice`). The page is built from the address, so a reload, a bookmark and
  a link someone was sent all open the same screen.
- **Test:** copy the address of every screen into a new window.

## 2. Back in the bar leads to the parent

- **You see:** someone opens a link to a page deep in the app. Back in the bar does nothing, or
  leaves the app for the site they came from.
- **Why:** Back was built as `history.back()`. That steps to whatever was before, and for someone
  who arrived directly, that is not the parent.
- **Fix:** Back is a link to the parent: `<a class="shell-back" href="/inbox">`. It always has
  somewhere to go. `assets/back.js` then improves the common case: when the entry before this one
  is that same parent, it steps back instead of adding the parent a second time. It asks the
  Navigation API (Chrome 102, Firefox 147, Safari 26.2); in an older browser the link is followed
  as written.
- **Source:** Android, "Principles of navigation": "Up and Back are identical within your app's
  task", "The Up button never exits your app", "Deep linking simulates manual navigation".

## 3. The browser's Back returns to where you were

- **You see:** after looking at one thing and going back, the list is at its top again, its
  filter is gone, or the next page of results has to be loaded again.
- **Why:** three different causes.
  - The list was rebuilt at its top. A browser restores the scroll position of a page it steps
    back to; a client-side router has to do the same, and has to wait until the list is there.
  - The filter lived in memory and not in the address (trap 1).
  - The list had loaded more rows as you scrolled, and only the first batch came back.
- **Fix:** adjustments in the address. Let the router restore the scroll position, and check that
  it does so for a list that loads in batches: keep what was loaded, or its extent, with the
  history entry (SvelteKit: a snapshot). Prefer a page (the document scrolls) for a plain list:
  its position is the one every browser restores.
- **Source:** HTML Standard, "Persisted history entry state": a browser should restore an entry's
  scroll positions when stepping back to it. Jakob Nielsen, "The Top 10 Web Design Mistakes of
  1999", item 1, "Breaking or Slowing Down the Back Button". Baymard Institute, Christian Holst,
  "4 Design Patterns That Violate 'Back' Button UX Expectations" (2020): returning from a product
  to its list is one of the four.

## 4. A link is a link

- **You see:** a row or a card can be clicked, but not opened in a new tab, not copied as a link,
  and a hover shows no address. Keyboard users can't reach it, or reach it and can't follow it.
- **Why:** it is a `div` or a `button` with a click handler that calls the router.
- **Fix:** what goes somewhere is `<a href>`, with the real address. A router can still take over
  the click. A button is for doing something on this page.
- **Source:** HTML Standard, the `a` element.

## 5. A new page starts at its top

- **You see:** after following a link the new page is scrolled halfway down, where the old one
  was. The tab still shows the old title. A screen reader says nothing, and Tab continues from a
  link that no longer exists.
- **Why:** a full page load resets all of this by itself. A client-side navigation swaps part of
  the page and resets none of it, unless the router does.
- **Fix:** on every navigation: the scroll position goes to the top (or to the `#fragment`), the
  document's title changes to name the new screen first ("Notifications · Settings · Mail"), and
  focus moves to the start of the new content. Check what the router does by itself before
  adding code:

  | Router, as documented in November 2026 | New page | Back | Focus | Announces |
  |---|---|---|---|---|
  | SvelteKit 3 | top, or the `#fragment` | position restored | the body, or an `autofocus` element | the new title |
  | React Router 8 | with `<ScrollRestoration>` | with `<ScrollRestoration>` | not handled | not handled |
  | Next.js 16, App Router | top of the new page | position kept | left where it was | the title, else the `h1` |

- **Source:** WCAG 2.2, 2.4.2 Page Titled (level A), with technique G88, and 2.4.3 Focus Order
  (level A). W3C WAI, curriculum module "Rich Applications" (informative): when a single-page app
  shows a new screen, place focus at the start of its content, as a page load would. Marcy Sutton
  with Fable Tech Labs, "What we learned from user testing of accessible client-side routing
  techniques" (2019). The routers' own documentation: SvelteKit "Accessibility" and "Link
  options", React Router "Accessibility" and `ScrollRestoration`, Next.js "Accessibility" and
  `Link`.

## 6. A new view adds to the history; what happens inside a view doesn't

- **You see:** after typing a search, Back has to be pressed once per letter. Or the opposite: a
  filter was applied, and Back leaves the list altogether instead of taking the filter off.
- **Why:** every change was pushed as a new entry, or none was.
- **Fix:** a new entry (`pushState`, a followed link) for what a person takes for a new view:
  another page, another thing, a filter or a sort order applied, a search sent off, a thing
  opened over its list. The current entry changed in place (`replaceState`) for what happens
  inside a view: each letter while a search is typed, more rows loaded, a section opened. Both
  kinds end up in the address. After Back, the screen shows the state it restored: the filter's
  control too, not only the rows.
- **Source:** Baymard Institute, Christian Holst, "4 Design Patterns That Violate 'Back' Button
  UX Expectations" (2020): people take a filtered or sorted list for a new view and expect Back
  to undo it, and expect Back to close an overlay; 59% of the sites tested broke at least one of
  the four expectations. MDN, History API, `pushState()` and `replaceState()`.

## 7. One pane on a phone

- **You see:** on a phone the list and the chosen thing sit side by side, each too narrow to
  read. Or the phone opens on an empty pane that says "Choose something".
- **Why:** the desktop's layout was kept and made narrower.
- **Fix:** below the width where both fit, one pane shows: the list while nothing is chosen, the
  chosen thing once something is. `assets/app-navigation.css` does it from one attribute,
  `data-open` on the split. The placeholder for "nothing chosen" exists only where both panes
  show.
- **Source:** Material 3, list-detail: one pane at compact width, one (recommended) or two at
  medium, two from 840dp. Apple, SwiftUI `NavigationSplitView`: in a narrow size it collapses its
  columns into a single stack; the Human Interface Guidelines prefer a split view in a regular,
  not a compact, environment. Microsoft, Windows "List/details": stacked up to 640 effective
  pixels, side by side from 641.

## 8. No Back where the list is in view

- **You see:** a wide window shows the list and the chosen thing, and above the thing a Back
  arrow that closes it. It does what a click on the list already does, and it leaves an empty
  pane.
- **Fix:** Back belongs to the single pane. The base hides it once both panes show.
- **Source:** Material 3, list-detail, "Single vs two-pane": the detail has a back button only in
  a single-pane layout.

## 9. The list stays put

- **You see:** choosing another row makes the list jump to its top, or the open row isn't marked,
  so nobody can tell which one is shown beside it.
- **Why:** the list is part of the chosen thing's page, so it is built again with every choice.
- **Fix:** the list belongs to a layout around the thing's route and stays mounted. The row that
  is open carries `aria-current="page"`, because its link leads to the page that is shown, and
  the mark hangs on that attribute.
- **Source:** WAI-ARIA 1.2, `aria-current`: `page` is the current page within a set of pages.
  Material 3, list-detail: the list shows a selected state only in a two-pane layout.

## 10. The place stays marked

- **You see:** on a page inside Settings, nothing in the row or column of places is marked.
- **Why:** the mark was tied to an exact match of the address.
- **Fix:** the place is marked on its own page and on every page inside it: `aria-current="page"`
  on its own page, `aria-current="true"` inside it. `assets/app-shell.css` styles both alike. A
  place's link always leads to the place's first screen, also from a page inside it.
- **Source:** WAI-ARIA 1.2, `aria-current`: `true` is the current item within a set. The
  specification has no example of a section that holds the current page; `true` is the value
  that fits, since the link doesn't lead to the current page itself. Apple, UIKit
  `UITabBarController`: a tap on a tab shows that tab's root view, also when it was selected.

## 11. One title per screen

- **You see:** two headings of the first level, or the same words twice: "Inbox" in the bar and
  again above the list.
- **Fix:** the `h1` is the thing when one is open and the place otherwise. Beside an open thing
  the list's heading is an `h2`. The document's title follows the same order: thing, place, app.

## 12. Gone is a state

- **You see:** an old link to something that was deleted shows a blank pane, a spinner that never
  ends, or the bare error page of the server, outside the app.
- **Fix:** inside the frame, in the place where the thing would be: that it no longer exists, and
  the way back to its list. The places stay usable around it.

## 13. Back and the title share one row

- **You see:** Back on a line of its own above a large title, or the page's actions scattered
  under the title.
- **Fix:** one bar: Back first, the title, the page's own actions at the end. On a phone Back is
  a key with a chevron; on a wider window it says where it leads, with the parent's name and
  never with the word "Back".
- **Source:** Material 3, app bars: a leading button (the back arrow), the headline, up to two
  trailing icon buttons. Apple Human Interface Guidelines, toolbars: the standard Back button,
  no text label that says Back, a title that confirms where you are and isn't the app's name.
  Nielsen Norman Group, Page Laubheimer, "Breadcrumbs: 11 Design Guidelines for Desktop and
  Mobile" (2018): a path shows the hierarchy, not where you have been, and on a phone it may be
  only the link to the parent.

## 14. The same places, in the same order

- **You see:** a place is missing on some screens, or the places change order between screens.
- **Fix:** the row or column of places is the same on every screen that has the frame.
- **Source:** WCAG 2.2, 3.2.3 Consistent Navigation (level AA).
