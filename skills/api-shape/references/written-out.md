# Written out: the TanStack model

How TanStack shapes logic that others build on, in the words of its own packages, and how to
build a unit of your own the same way. The code here was type-checked on 27 November 2026 against
`@tanstack/react-table` 9.3.1, `@tanstack/react-query` 5.108.4, React 19.3 and Svelte 5.59. The
selection example ran its assertions in Node 24, and the Svelte example was mounted and clicked
through in jsdom. The React table was compiled, not run.

## What the model is

TanStack's own word for it is "explicit": one of its four product tenets is headed
Predictable, Explicit, Type-Safe Behavior, and rules out hidden global state. TanStack Table 9
ships its own skill inside its npm package (`node_modules/@tanstack/table-core/skills/`); what
follows is taken from there, from the package's types and from the docs.

- **It renders nothing.** The table works out state and rows. The markup, its meaning, its
  styles and what happens on a click belong to whoever renders it. The docs call this headless,
  and give the reason: state, events and the processing of data are the hard part, and kept
  apart they can be used under any look.
- **A feature exists once it is registered.** `tableFeatures({ … })` lists what this table can
  do. Sorting that isn't in the list has no method, no state and no code in the bundle. The set
  of all features exists too, and the package names it for what it is: a convenience with a
  bundle's cost. Measured with esbuild 0.28, minified: a table with no optional feature is 25 kB,
  with sorting 32 kB, with every feature 95 kB.
- **Every piece of state has one owner, and the caller chooses it** among three. Left alone,
  the table owns a piece, and `initialState` says where it starts. Or the framework's state owns
  it: the current value in `state`, and a callback that is told what it should become. Or a
  store of the caller's own does (`atoms`), which the docs prefer. Whoever owns it, it can be
  read from outside.
- **Types follow from what was written.** The columns and the list of features are written once;
  the type of every cell, every option and every piece of state comes from them. The caller
  fills in no type by hand. A feature that isn't registered is gone from the types too.
- **The core knows no framework.** `@tanstack/table-core` builds a table from plain values. An
  adapter (`@tanstack/react-table`, `@tanstack/svelte-table`, eight more) is the thin part that
  joins the table's state to the framework's own.

```tsx
import { useState } from 'react';
import {
	createColumnHelper,
	createSortedRowModel,
	rowSortingFeature,
	sortFn_alphanumeric,
	tableFeatures,
	useTable,
	type SortingState
} from '@tanstack/react-table';

type Invoice = { id: string; customer: string; amount: number };

// Everything the table can do is written here. What isn't registered doesn't exist: no method,
// no state, no code in the bundle.
const features = tableFeatures({
	rowSortingFeature,
	sortedRowModel: createSortedRowModel(),
	sortFns: { alphanumeric: sortFn_alphanumeric }
});

// The columns are written out once; every cell's type follows from them.
const helper = createColumnHelper<typeof features, Invoice>();
const columns = helper.columns([
	helper.accessor('customer', { header: 'Customer' }),
	helper.accessor('amount', { header: 'Amount, €' })
]);

export function Invoices({ data }: { data: Invoice[] }) {
	// The caller owns this piece of state: it can put it in the address, or reset it.
	const [sorting, setSorting] = useState<SortingState>([{ id: 'amount', desc: true }]);
	const table = useTable({ features, columns, data, getRowId: (row) => row.id, state: { sorting }, onSortingChange: setSorting });

	// The library renders nothing. The markup, its meaning and its styles are the caller's.
	return (
		<table>
			<tbody>
				{table.getRowModel().rows.map((row) => (
					<tr key={row.id}>
						{row.getAllCells().map((cell) => (
							<td key={cell.id}>
								<table.FlexRender cell={cell} />
							</td>
						))}
					</tr>
				))}
			</tbody>
		</table>
	);
}
```

In TanStack Query the same hand shows in the call. Since version 5 every call takes one object
with named keys; the forms with arguments by position were removed, because they were hard to
keep right in the types. The key names every variable the request depends on. `queryOptions`
does nothing when it runs: it exists so that the types follow from one definition.

```ts
import { queryOptions } from '@tanstack/react-query';

type Invoice = { id: string; customer: string; amount: number };
declare function fetchInvoice(id: string): Promise<Invoice>;

// One object with named keys. The key names everything the function depends on, written out.
export const invoiceQuery = (id: string) =>
	queryOptions({
		queryKey: ['invoices', id],
		queryFn: () => fetchInvoice(id),
		staleTime: 60_000
	});
```

That is what "verbose" buys. The call site is longer, and everything that happens can be read
there.

## Build like it

A unit of logic of your own, in the same shape: choosing several rows of a list. It is the
logic of `select.js` in the skill `lists-and-tables`, without a document to act on.

```ts
/** Which rows are chosen: their ids. */
export type SelectionState = ReadonlySet<string>;

/** A new value, or a function from the value before to the new one. */
export type Updater<T> = T | ((previous: T) => T);

export interface SelectionOptions {
	/** The ids that can be chosen, in the order they show. Read on every call, never copied. */
	ids: () => readonly string[];
	/** Where it starts, while the selection owns its state. */
	initialState?: SelectionState;
	/** The caller owns the state: this returns its current value. Give `onStateChange` with it. */
	state?: () => SelectionState;
	/** Told every new value. With `state`, the caller stores it; without, it only listens. */
	onStateChange?: (next: SelectionState) => void;
}

/**
 * Choosing several of a set of rows. Logic only: it renders nothing, knows no framework and
 * holds no state the caller can't read, set or own.
 */
export function createSelection(options: SelectionOptions) {
	let own: SelectionState = options.initialState ?? new Set();
	/** The row a range starts from: the last one toggled. */
	let anchor: string | null = null;

	const getState = (): SelectionState => (options.state ? options.state() : own);

	function setState(updater: Updater<SelectionState>) {
		const next = typeof updater === 'function' ? updater(getState()) : updater;
		if (!options.state) own = next;
		options.onStateChange?.(next);
	}

	return {
		getState,
		setState,
		isSelected: (id: string) => getState().has(id),
		/** Of the rows that show: are all chosen, some, or none? */
		getAllState(): 'all' | 'some' | 'none' {
			const ids = options.ids();
			const chosen = ids.filter((id) => getState().has(id)).length;
			return chosen === 0 ? 'none' : chosen === ids.length ? 'all' : 'some';
		},
		/** One row. With `range`, every row from the last one toggled to this one takes its new state. */
		toggle(id: string, { range = false }: { range?: boolean } = {}) {
			const ids = options.ids();
			const select = !getState().has(id);
			const from = range && anchor !== null ? ids.indexOf(anchor) : -1;
			const to = ids.indexOf(id);
			const span = from === -1 || to === -1 ? [id] : ids.slice(Math.min(from, to), Math.max(from, to) + 1);
			setState((previous) => {
				const next = new Set(previous);
				for (const each of span) select ? next.add(each) : next.delete(each);
				return next;
			});
			anchor = id;
		},
		/** All rows that show, or none of them if all were chosen. */
		toggleAll() {
			const ids = options.ids();
			const all = ids.every((id) => getState().has(id));
			setState((previous) => {
				const next = new Set(previous);
				for (const id of ids) all ? next.delete(id) : next.add(id);
				return next;
			});
		},
		clear() {
			anchor = null;
			setState(new Set());
		}
	};
}

export type Selection = ReturnType<typeof createSelection>;
```

The rules it follows:

1. **It returns state, questions and acts.** `getState`, then `isSelected` and `getAllState`,
   then `toggle`, `toggleAll` and `clear`. No element, no class, no event listener.
2. **One argument, an object with named keys.** A second argument is an object too:
   `toggle(id, { range: true })` says what `toggle(id, true)` hides.
3. **One owner per piece of state.** Without `state` the unit keeps it and `initialState` says
   where it starts. With `state` and `onStateChange` the caller keeps it, and can store it in the
   address, reset it, or refuse a change. `getState()` reads it in both cases.
4. **A change is a value or a function of the value before,** so two changes in a row don't
   lose each other.
5. **What it needs is handed in.** The ids come through `ids`, read on every call. Nothing is
   looked up in a global, and nothing happens because a file was imported.
6. **A feature is something the caller passes.** What is left out of the options is left out of
   the bundle. A flag that switches a built-in feature off still ships the feature.
7. **Its types need no help.** `ReturnType<typeof createSelection>` is the whole type; the caller
   writes no generic.

Its test needs no framework and renders nothing. Node 24 runs the file as it stands
(`node selection.test.ts`), which is why it names its neighbour with `.ts`:

```ts
import assert from 'node:assert/strict';
import { createSelection, type SelectionState } from './selection.ts';

const ids = ['a', 'b', 'c', 'd', 'e'];

// the selection owns its state
const own = createSelection({ ids: () => ids });
assert.equal(own.getAllState(), 'none');
own.toggle('b');
assert.deepEqual([...own.getState()], ['b']);
assert.equal(own.getAllState(), 'some');
own.toggle('d', { range: true });
assert.deepEqual([...own.getState()].sort(), ['b', 'c', 'd']);
own.toggle('b', { range: true }); // back to b: the range b to d takes b's new state, unchosen
assert.deepEqual([...own.getState()], []);
own.toggleAll();
assert.equal(own.getAllState(), 'all');
own.toggleAll();
assert.equal(own.getAllState(), 'none');

// the caller owns the state
let held: SelectionState = new Set(['a']);
const seen: number[] = [];
const controlled = createSelection({ ids: () => ids, state: () => held, onStateChange: (next) => { held = next; seen.push(next.size); } });
controlled.toggle('c');
assert.deepEqual([...held].sort(), ['a', 'c']);
held = new Set(); // the caller changes it from outside
assert.equal(controlled.isSelected('a'), false);
controlled.clear();
assert.deepEqual(seen, [2, 0]);

// a caller that only listens and refuses the change: the state stays the caller's
let fixed: SelectionState = new Set(['a']);
const refused = createSelection({ ids: () => ids, state: () => fixed, onStateChange: () => {} });
refused.toggle('b');
assert.deepEqual([...refused.getState()], ['a']);
console.log('selection: all assertions pass');
```

The adapter is the few lines that hold the state the framework's way. In Svelte 5:

```ts
import { createSelection, type SelectionState } from './selection.js';

/** The same logic, with its state held the way Svelte holds state. */
export function useSelection(ids: () => readonly string[]) {
	let state = $state.raw<SelectionState>(new Set());
	return createSelection({ ids, state: () => state, onStateChange: (next) => (state = next) });
}
```

And where it is used, the markup is the caller's, built from parts (see `modular.md`):

```svelte
<script lang="ts">
	import * as Card from './index.js';
	import { useSelection } from './selection.svelte.js';

	let { rows }: { rows: { id: string; name: string }[] } = $props();

	const selection = useSelection(() => rows.map((row) => row.id));
</script>

<Card.Root size="compact">
	<Card.Title>{selection.getState().size} chosen</Card.Title>
	<ul>
		{#each rows as row (row.id)}
			<li>
				<label>
					<input
						type="checkbox"
						checked={selection.isSelected(row.id)}
						onclick={(event) => selection.toggle(row.id, { range: event.shiftKey })}
					/>
					{row.name}
				</label>
			</li>
		{/each}
	</ul>
</Card.Root>
```

## When written out is too much

Written out has a price: the fifth table of an app repeats what the first four wrote. The
answer is not a shorter library. The library stays written out, and the app writes its own short
form once, in its own code: a function that fixes the features and the defaults this app uses.
TanStack Table has a function for exactly that, `createTableHook`: it fixes the features and the
defaults once, and every call still gives its own data, columns and state. A table that stands
alone stays on the long form. The short form belongs to the app; the next app writes another.

## The traps of this half

### Logic welded to markup

- **You see:** `<DataTable sortable filterable paginated columns={…} />`. The first table that
  needs another header, a row that opens, or its own empty state can't be built with it.
- **Fix:** two layers. A core that works out state and rows, and parts that render them. The
  caller joins them.

### State nobody can reach

- **You see:** a filter the page can't put in the address, a dialog that can't be opened from
  outside, a selection that can't be cleared after a save. Or two copies of one value that drift
  apart.
- **Why:** the state sits inside the unit, with no way to read it, set it or hear it change. Or
  it was copied out into a second place.
- **Fix:** name every piece. For each: readable always, and one owner. Say which in the options
  (`state` and `onStateChange`, or `initialState`).

### Arguments by position

- **You see:** `createList(items, true, false, 20)`. Nobody can read the call, and the fifth
  argument breaks every caller.
- **Fix:** one object with named keys, also for the options of a single act. A new key breaks
  nobody.

### Things that happen unasked

- **You see:** a feature that is on unless it is switched off. A plugin that registers itself
  when its file is imported. A setting read from a global.
- **Fix:** the caller writes what it uses, and what is not written does not happen. The all-in
  set may exist beside it, under a name that says what it costs.

### Types the caller has to write

- **You see:** `useThing<Row, Filters, string>(…)`, or `any` at the edge, or the same list of
  names typed in three places.
- **Fix:** one definition that is written once, and types that follow from it. A wrong column id
  or a wrong variant then fails to compile at the call site.

### The framework inside the core

- **You see:** a hook that holds all the logic, so nothing of it can be tested without rendering
  and nothing can be used from the other framework.
- **Fix:** the logic in plain functions and values. The hook, the rune or the store is an adapter
  of a few lines around it.

## Sources

- TanStack, "Product Tenets" (tanstack.com/tenets): four tenets, among them Predictable,
  Explicit, Type-Safe Behavior and Composable, Platform-Aligned Primitives.
- `@tanstack/table-core` 9.3.1 and `@tanstack/react-table` 9.3.1, the skills inside the npm
  packages: `core`, `table-features`, `table-state`, and the reference `create-table-hook`.
- TanStack Table docs, version 9: "Overview" (What is "Headless" UI?), "Features Guide" (why the
  list of features is required: the bundle's size, and types that fit), "Table State", and
  "Installation" (the core and its adapters).
- TanStack Query docs, version 5: "Migrating to TanStack Query v5" (a single signature, one
  object), "Query Options", "Query Keys".
- TanStack Router docs, "Overview": types inferred from the routes as they are written, and the
  search part of the address treated as state.
- Juntao Qiu, "Headless Component: a pattern for composing React UIs" (martinfowler.com, 2023).
  Kent C. Dodds, "Inversion of Control" (2019).
- Ariya Hidayat, "The Pitfalls of Boolean Trap" (2011): a bare `true` can't be read where it is
  written.
