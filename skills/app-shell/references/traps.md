# The traps of an app's frame

The fourteen checks of SKILL.md, each with what you see when it's wrong, why it happens, the fix
as `assets/app-shell.css` has it, the usual utility class, and where the rule comes from. Read the
entry of a check that failed, or all of them before porting the base into a utility-class project.

## 1. One scroller

- **You see:** two scrollbars side by side. The wheel moves the page until it ends, then the box
  inside it, or the other way round. The bar leaves with the page.
- **Why:** a wrapper with a fixed height (`height: 100vh`, `h-screen`) sits in a document that
  still grows, or a box got `overflow: auto` to "make it scroll" while its parents have no height
  to hold it to.
- **Fix:** decide page or workspace and build only that. Page: nothing in the frame has a fixed
  height or `overflow`, except the sidebar. Workspace: the shell is exactly as tall as the window,
  and every box from the shell down to the part that scrolls has `min-height: 0`. A grid or flex
  child is otherwise at least as tall as its content, so it grows and the page scrolls instead.
- **Utility classes:** page `min-h-svh` on the shell; workspace `h-dvh` on the shell and `min-h-0`
  on every flex or grid child down to the scroller, which gets `overflow-auto`.
- **Source:** CSS Flexible Box Layout, "Automatic Minimum Size of Flex Items"; CSS Grid Layout,
  "Automatic Minimum Size of Grid Items".
- **Why a page is the default:** it has none of this. And the document is what a phone's browser
  watches. In Chromium the address bar moves with the root scroller, which is the document unless
  an inner scroller fills the whole window. WebKit on iOS answers a tap on the status bar only for
  the document, not for a box that scrolls inside it. (Chromium, `core/page/scrolling/README.md`;
  WebKit, `ScrollingTreeScrollingNodeDelegateIOS.mm`. Both read from the source code, not from
  documentation.)

## 2. The sidebar stays

- **You see:** on a long page the sidebar scrolls out of view, or it is as long as the page and
  its lower part can never be reached.
- **Why:** the sidebar is a column of the page's grid, so it is as tall as the page.
- **Fix:** `position: sticky; top: 0; align-self: start; height: 100svh; overflow-y: auto`. It has
  the window's height and scrolls on its own when it holds more. `overscroll-behavior-y: contain`
  keeps its scroll from moving the page when it reaches its end.
- **Utility classes:** `sticky top-0 self-start h-svh overflow-y-auto overscroll-y-contain`.
- **Why `svh` and not `dvh`:** a column that follows the browser's moving bars changes height
  while the page scrolls.

## 3. Nothing under a bar

- **You see:** the last row of a list can't be read because the row of places covers it. Or a link
  to `#section` lands with the heading under the top bar, or Tab moves focus to a field that the
  bar hides.
- **Why:** a bar with `position: fixed` is taken out of the page, so the content runs under it. A
  sticky top bar covers whatever scrolls to the top edge.
- **Fix, lower bar:** make it `position: sticky; bottom: 0` in a grid row of its own. It stays at
  the window's lower edge and still takes its space. With a fixed bar the content needs
  `padding-bottom` of the bar's height plus the safe area, and that pair drifts apart.
- **Fix, top bar:** `scroll-padding-top` on the scroller (`html` in a page), the bar's height plus
  a little air. It applies to anchor jumps and to focus moving by keyboard.
- **Fix, focus under the lower bar:** `scroll-padding-bottom` of that bar's height
  (`--shell-cover-bottom`). The bar takes its own space, but it still lies over the window's lower
  edge: a link that takes focus behind it counts as in view, and the browser leaves it there.
  Measured on 27 November 2026: a link 17px below the bar's upper edge stayed hidden without it.
- **Utility classes:** `sticky bottom-0`; `scroll-pt-18` on `html` for a 56px bar.
- **Source:** WCAG 2.2, 2.4.11 Focus Not Obscured (Minimum), level AA, which names sticky headers
  as the usual cause and `scroll-padding` as a sufficient technique (C43); MDN, `scroll-padding-top`.

## 4. Heights in `svh` or `dvh`, never `vh`

- **You see:** on a phone the row of places sits under the browser's own bar, or the page is a few
  pixels taller than the screen and scrolls although it holds almost nothing.
- **Why:** on a phone `100vh` is the height of the window with the browser's bars moved away, the
  largest it can be. While they show, the window is shorter than that.
- **Fix:** three units say which height is meant. `svh`: the bars showing, the smallest window.
  `lvh`: the bars away, the largest. `dvh`: whatever it is right now.
  - A page's minimum height: `min-height: 100svh`. It never jumps.
  - A workspace's height: `height: 100dvh`. The frame is the window, as it is now.
  - A sticky column: `height: 100svh`.
  - Keep a `vh` line before each for browsers from before 2022 (the units came with Safari 15.4,
    Firefox 101 and Chrome 108).
- **Utility classes:** `min-h-svh`, `h-dvh`, `h-svh`. Never `h-screen` or `min-h-screen` in a frame.
- **Source:** CSS Values and Units Level 4, "Viewport-percentage Lengths"; web.dev, "The large,
  small, and dynamic viewport units".

## 5. Nothing scrolls sideways

- **You see:** the whole page moves sideways on a phone, usually by a few pixels, sometimes by a
  table's width.
- **Why:** a grid column of `1fr` is `minmax(auto, 1fr)`: it never gets narrower than its widest
  content. A flex child has the same minimum. One table, one line of code, one long address or one
  picture with a set width widens the column, and the column widens the page.
- **Fix:** `grid-template-columns: minmax(0, 1fr)` for the content column, `min-width: 0` on the
  content, `overflow-wrap: anywhere` so a long word breaks. What is wide by nature (a table, code)
  gets a wrapper of its own with `overflow-x: auto` and scrolls inside it.
- **Don't:** hide it with `overflow-x: hidden` on the body. That cuts content off and breaks
  sticky bars (trap 7).
- **Utility classes:** `grid-cols-[minmax(0,1fr)]`, `min-w-0`, `[overflow-wrap:anywhere]`,
  `overflow-x-auto` on the table's wrapper.
- **Source:** CSS Grid Layout, "Flexible Lengths: the fr unit"; WCAG 2.2, 1.4.10 Reflow, level AA
  (no scrolling in two directions at a width of 320 CSS pixels).

## 6. The title gives way

- **You see:** a long title pushes the bar's actions off the screen, or wraps and makes the bar
  two lines tall.
- **Why:** the title is a flex child and won't shrink below its text.
- **Fix:** on the title `flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis;
  white-space: nowrap`. The actions get `flex: none`.
- **Utility classes:** `min-w-0 flex-1 truncate` on the title, `shrink-0` on the actions.

## 7. Sticky parts stick

- **You see:** a bar with `position: sticky` scrolls away like any other element.
- **Why:** a sticky element sticks inside its nearest ancestor that can scroll, and any ancestor
  with `overflow: hidden`, `auto` or `scroll` counts as one, even when it never scrolls. The usual
  culprit is an `overflow-x: hidden` on a wrapper, put there to hide a sideways scroll.
- **Fix:** remove that `overflow` and fix the sideways scroll at its cause (trap 5). Where
  something really has to be clipped, `overflow: clip` clips without making a scroller, as long as
  it is set for both directions: `clip` one way beside `auto` the other way still makes one.
- **Source:** CSS Positioned Layout Level 3, sticky positioning; MDN, `position`; CSS Overflow
  Level 3, `overflow: clip`.

## 8. The frame holds still

- **You see:** going from a short page to a long one, everything jumps a few pixels to the left.
- **Why:** on systems that draw scrollbars in the layout, the scrollbar takes width only when the
  content overflows.
- **Fix:** `scrollbar-gutter: stable` on what scrolls: `html` in a page, the scrolling part in a
  workspace. Browsers without it (Safari before 18.2) ignore the line and shift as before.
- **Utility classes:** `[scrollbar-gutter:stable]`.
- **Source:** CSS Overflow Level 3, `scrollbar-gutter`; MDN, `scrollbar-gutter`.

## 9. Where you are is marked

- **You see:** the current place is the same as the others but a slightly darker grey. Nobody can
  tell at a glance where they are.
- **Fix:** the link of the current place carries `aria-current="page"`, and the style hangs on
  that attribute, so what a screen reader hears and what the eye sees can't drift apart. Mark it
  with more than a tone: a heavier weight and a ground of its own (a pill behind the glyph in the
  row, the whole row in the column).
- **Utility classes:** `aria-[current=page]:font-semibold aria-[current=page]:bg-…`.
- **Source:** WAI-ARIA 1.2, `aria-current`; Nielsen's first heuristic, visibility of system
  status; Material 3, navigation bar (the active indicator).

## 10. A finger gets 44px

- **You see:** on a touch tablet the sidebar's rows are as tight as on a desktop and get mistapped.
  After a tap, a row keeps its hover colour until something else is tapped.
- **Why:** the size was tied to the window's width, and a tablet is wide. `:hover` matches the last
  thing touched.
- **Fix:** tie size to the pointer: `@media (pointer: coarse)` raises rows and buttons from 36px to
  44px. Put hover styles in `@media (hover: hover)`.
- **Utility classes:** `pointer-coarse:h-11`. Tailwind 4 already limits `hover:` to devices that
  hover; a hand-written `[&:hover]` selector skips that and needs the media query itself.
- **Source:** Apple Human Interface Guidelines, Buttons (a hit region of at least 44 by 44
  points); Material 3, target sizes (48 by 48 dp for touch); WCAG 2.2, 2.5.8 Target Size (Minimum),
  level AA, 24 by 24 CSS pixels as the floor, and 2.5.5 (Enhanced), level AAA, 44 by 44; MDN,
  `pointer` and `hover` media features.

## 11. Tab starts at the skip link

- **You see:** a keyboard user has to pass every place on every page before reaching the content.
  Or focus runs through the content before the places that are drawn before it.
- **Fix:** the order in the markup is skip link, places, bar, content. The skip link points at the
  content, which has an `id` and `tabindex="-1"` so it can take focus. After a navigation inside
  the app, focus moves to the content or its title; most routers do it, check that this one does.
- **Source:** WCAG 2.2, 2.4.1 Bypass Blocks (level A) and 2.4.3 Focus Order (level A).

## 12. The edges line up

- **You see:** the title starts a few pixels left or right of the text under it. The plus at the
  bar's end sits further in than the content's right edge. The first place in the sidebar is
  higher or lower than the title beside it.
- **Why:** the bar and the content got their side padding separately, and a button's glyph sits
  inside a hit area that is larger than the glyph.
- **Fix:** one token for the side margin, used by the bar and by the content. The last action is
  pulled out by half the difference between its hit area and its glyph. The sidebar's top padding
  is half the difference between the bar's height and a row's height, so the first row is centred
  on the bar's line.

## 13. The frame clears the device

- **You see:** on a phone held sideways the content keeps white bands left and right, or the row
  of places runs under the home indicator, or the title sits under the notch.
- **Why:** by default (`viewport-fit=auto`) the browser keeps the whole page inside the safe
  area, which leaves the bands. With `viewport-fit=cover` the page fills the screen and has to keep
  its own content clear of the edges.
- **Fix:** `viewport-fit=cover` in the viewport meta. Then `env(safe-area-inset-top)` on the top
  bar's padding, `env(safe-area-inset-bottom)` on the row of places, left and right on the shell.
  Each bar adds the inset to its own padding, so its ground reaches the edge and its content
  doesn't.
- **Utility classes:** `pt-[env(safe-area-inset-top)]`, `pb-[env(safe-area-inset-bottom)]`.
- **Source:** WebKit, "Designing Websites for iPhone X"; CSS Environment Variables Level 1, safe
  area inset variables; Chrome for Developers, "Edge-to-edge" (Chrome on Android from 135).
- **Can't be checked in a desktop browser.** On a rectangular display the insets are zero.

## 14. A field at the lower edge stays above the keyboard

- **You see:** in a conversation the on-screen keyboard covers the field you are typing in.
- **Why:** by default the keyboard changes only what is visible, not the page's layout. A frame
  of `100dvh` then still reaches down behind the keyboard.
- **Fix:** `interactive-widget=resizes-content` in the viewport meta. The keyboard then makes the
  window itself shorter, the `100dvh` frame follows, and the field stays on top of the keyboard.
  Chrome on Android (from 108) and Firefox on Android (from 133) support it. No released Safari
  did in November 2026: on iOS the field needs the `visualViewport` API to follow the keyboard.
  That is script, and not part of this base.
- **Also:** a text field is at least 16px. iOS zooms the page when a smaller field takes focus.
- **Source:** MDN, viewport meta tag, `interactive-widget`; CSS Viewport Module, "Interactive
  widget"; Chrome for Developers, "Prepare for viewport resize behavior changes coming to Chrome
  on Android".
- **Can't be checked in a desktop browser.**

## The standards behind the frame

- **Size classes.** Material 3's breakpoints by width (Android calls them window size classes):
  compact below 600dp, medium from 600, expanded from 840, large from 1200, extra-large from 1600.
  This base uses the first line only: compact below 600, regular from there. Apple's size classes,
  compact and regular, name the same split.
- **The row of places.** Material 3, navigation bar: three to five destinations. Apple's Human
  Interface Guidelines, tab bars: for moving between an app's top-level sections, visible in each
  of them, never for actions; as few tabs as the app needs, because tabs that don't fit end up
  behind a More tab.
- **The column of places.** Material 3 recommends a navigation rail from the medium width up, and
  since May 2025 the expanded rail in place of the navigation drawer. Apple's guidelines say a
  sidebar needs a lot of room, and on iPad prefer a tab bar that can open into a sidebar. This
  base follows Material and the habit of web apps: a column from 600px.
- **Visible places beat a menu.** Nielsen Norman Group, Kara Pernice and Raluca Budiu, "Hamburger
  Menus and Hidden Navigation Hurt UX Metrics" (2016): hiding a site's main navigation roughly
  halves how often people find it, and tasks take longer.
- **The term.** "App shell" comes from Google's application shell architecture for web apps that
  load at once: the minimal HTML, CSS and JavaScript of the interface, cached, with the content
  loaded into it (Addy Osmani and Matt Gaunt, "Instant Loading Web Apps with an Application Shell
  Architecture", 2015). This skill uses the word for the frame's layout only, not for caching.
- **Newer CSS.** The base uses what every current browser has, plus one enhancement behind
  `@supports`: the line under the bar that appears on scroll (scroll-driven animations: Chrome
  115, Safari 26, Firefox 159).
- **Chrome's Modern Web Guidance** (github.com/GoogleChrome/modern-web-guidance) has no guide for
  the frame itself, which is why this skill exists. Its guides cover the pieces, and go further
  on each: `css/css-layout` (`min-width: 0`, `overflow: clip`, `scrollbar-gutter`),
  `user-experience/form-factor-adaptation` (target sizes, safe areas, reflow at 320px),
  `ui-atoms/state-aware-sticky-headers`, `ui-components/navigation-drawer` and
  `ui-components/stack-drill-down`. Read them in the repository; its command-line tool reports
  usage to Google.
