// Back that goes back.
//
// Back in a bar is a link to the parent, so it works for someone who arrived here directly: from
// a shared link, a bookmark, a reload. But when the parent is also the page you just came from,
// following the link would add a third entry to the history (list, item, list again) and open
// the list at its top. Then a real step back is better: it returns to the list where you left it.
//
// This asks the browser's Navigation API whether the entry before this one is the link's own
// address. Where the API is missing, or the answer is no, the link is followed as written.
// Load it on pages that have a .shell-back: <script src="back.js" defer></script>

document.addEventListener('click', (event) => {
	const link = event.target instanceof Element ? event.target.closest('a.shell-back') : null;
	// a click that means "open elsewhere" (a modifier key, another button) is left alone
	if (!link || event.defaultPrevented || event.button !== 0) return;
	if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

	const history = window.navigation;
	if (!history?.canGoBack || !history.currentEntry) return;

	const before = history.entries()[history.currentEntry.index - 1];
	if (!before?.url || !samePage(before.url, link.href)) return;

	event.preventDefault();
	history.back();
});

/** The same address, whatever the #fragment. */
function samePage(a, b) {
	const [left, right] = [new URL(a), new URL(b)];
	return left.origin === right.origin && left.pathname === right.pathname && left.search === right.search;
}
