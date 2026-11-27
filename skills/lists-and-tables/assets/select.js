// select.js: choosing several rows of a set to act on them at once.
//
// Without it every row's checkbox works, the bar of acts appears with the first row chosen
// (`:has()` in lists-and-tables.css), and Clear empties the choice (a reset button in the form).
// This adds the three things that need a script:
//
//   <input type="checkbox" data-set-all />      all rows on this page; mixed while only some are
//   <output data-set-count="{n} selected" />    how many are chosen; {n} is the number
//   Shift and a click                           every row from the last one clicked to this one
//
// Both parts are `hidden` in the markup and shown here, so nothing stands there dead when the
// script hasn't run. In a framework this is state of the component, or of a headless table
// library: keep the markup and the stylesheet, and leave this file out.

/** The last row's checkbox that was clicked: where a Shift-click starts from. */
let last = null;

const rows = (set) => [...set.querySelectorAll('input[data-set-row]')];

function show(set) {
	const boxes = rows(set);
	const chosen = boxes.filter((box) => box.checked).length;

	const all = set.querySelector('input[data-set-all]');
	if (all) {
		all.closest('[hidden]')?.removeAttribute('hidden');
		all.checked = chosen > 0 && chosen === boxes.length;
		// mixed exists only as a property: there is no attribute for it
		all.indeterminate = chosen > 0 && chosen < boxes.length;
	}

	const count = set.querySelector('[data-set-count]');
	if (count) {
		count.hidden = false;
		count.textContent = (count.dataset.setCount ?? '{n}').replace('{n}', String(chosen));
	}
}

document.addEventListener('click', (event) => {
	const box = event.target instanceof HTMLInputElement && event.target.matches('[data-set-row]') ? event.target : null;
	if (!box) return;
	const set = box.closest('.set');
	if (set && event.shiftKey && last && last !== box && set.contains(last)) {
		const boxes = rows(set);
		const [from, to] = [boxes.indexOf(last), boxes.indexOf(box)].sort((a, b) => a - b);
		// the rows between take the state this click gave its own row
		for (const between of boxes.slice(from, to + 1)) between.checked = box.checked;
	}
	last = box;
});

document.addEventListener('change', (event) => {
	const box = event.target;
	if (!(box instanceof HTMLInputElement)) return;
	const set = box.closest('.set');
	if (!set || !box.matches('[data-set-all], [data-set-row]')) return;
	if (box.matches('[data-set-all]')) for (const row of rows(set)) row.checked = box.checked;
	show(set);
});

// Clear: the form empties its checkboxes after this event, so count once it has.
document.addEventListener('reset', (event) => {
	const form = event.target;
	if (!(form instanceof HTMLFormElement)) return;
	const sets = form.matches('.set') ? [form] : [...form.querySelectorAll('.set')];
	setTimeout(() => sets.forEach(show));
});

for (const set of document.querySelectorAll('.set')) {
	if (set.querySelector('input[data-set-row]')) show(set);
}
