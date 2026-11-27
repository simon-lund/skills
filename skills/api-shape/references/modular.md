# Modular: the shadcn model

How shadcn/ui and shadcn-svelte cut what is seen into modules, and how to build a part of your
own the same way. The code here was type-checked on 27 November 2026 against React 19.3 with
class-variance-authority 0.7, and Svelte 5.59 with tailwind-variants 4.0. The Svelte parts were
also mounted in jsdom; the React parts were compiled, not run.

## What the model is

shadcn/ui says of itself that it is not a component library but a way to build your own. Its
documentation names five things it stands on; the first three are what "modular" means here.

- **Open code.** The source of a component goes into the project, and is changed there. The
  reason it gives: with an installed library, the first thing it doesn't do leads to wrapping
  its components, overriding its styles, or mixing in a second library.
- **Composition.** Every component has the same kind of interface: parts the caller arranges.
  The card is seven separate functions (`Card`, `CardHeader`, `CardTitle`, `CardDescription`,
  `CardAction`, `CardContent`, `CardFooter`), the dialog ten.
- **Distribution.** A unit is described by a small file (`registry-item.json`: its files, what
  it depends on, which other units it needs), and a command line tool places it. Units are taken
  one at a time.

How a part is written, in the current source of both libraries:

- **One element, with that element's props.** `React.ComponentProps<"div">` with the rest spread
  onto the element; in shadcn-svelte `...restProps` and `ref = $bindable(null)`. No `forwardRef`
  since February 2025: in React 19 `ref` is a prop.
- **A name on every part.** Since February 2025 every part carries `data-slot`, so it can be
  styled from its parent.
- **Kinds as a closed list:** `class-variance-authority` (`cva`: `variants`, `defaultVariants`,
  `compoundVariants`) in React, `tailwind-variants` (`tv`) in shadcn-svelte.
- **Classes merged by one helper,** `cn()`, with the caller's class last. Since September 2026
  both libraries take it from the package `cn`; the helper written out below is the same thing.
- **Behaviour comes from a primitive underneath.** A part styles and names; it doesn't write its
  own focus handling. shadcn/ui stands on Base UI by default since July 2026, with Radix and
  React Aria as the other bases; shadcn-svelte stands on Bits UI.
- **A part can lend itself to another element,** and how is the primitive's: `asChild` on
  Radix, a `render` prop on Base UI, a `child` snippet on Bits UI. For a link that looks like a
  button, shadcn's page for its Base UI button says to put the button's kinds
  (`buttonVariants`) on the link.
- **State starts inside and can be owned from outside:** `open`, `defaultOpen` and
  `onOpenChange`; `value`, `defaultValue` and `onValueChange`.

**The full specification of this half exists:** components.build, by Hayden Bleasel and shadcn,
with its own skill (`building-components`). Its examples are in React. Read it for the long
form; what follows is the short one, with Svelte 5 beside React.

## The same card, twice

A prop for every idea:

```tsx
import type { ReactNode } from 'react';

// Don't: one component, and a prop for every idea anyone has had about it.
interface CardProps {
	title: string;
	subtitle?: string;
	icon?: ReactNode;
	actionLabel?: string;
	onAction?: () => void;
	showFooter?: boolean;
	footerText?: string;
	compact?: boolean;
	danger?: boolean;
}

export function Card({ title, subtitle, icon, actionLabel, onAction, showFooter, footerText, compact, danger }: CardProps) {
	return (
		<div className={`card ${compact ? 'card-compact' : ''} ${danger ? 'card-danger' : ''}`}>
			<div className="card-header">
				{icon}
				<h3>{title}</h3>
				{subtitle && <p>{subtitle}</p>}
				{actionLabel && <button onClick={onAction}>{actionLabel}</button>}
			</div>
			{showFooter && <div className="card-footer">{footerText}</div>}
		</div>
	);
}

// The next idea (a badge beside the title, a second action, a link as the title) is a new prop.
export const usage = <Card title="Invoice 1042" subtitle="Northlight Studio" actionLabel="Open" onAction={() => {}} showFooter footerText="Due 8 Dec" />;
```

A part for every place:

```tsx
import type { ComponentProps } from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from './cn.js';

// Do: every part is its own small component. It is one element, takes that element's own props,
// merges the caller's class last, and names itself for styling from outside.

export const cardVariants = cva('flex flex-col gap-4 rounded-xl border p-6', {
	variants: {
		// a closed set: one prop per question, never two booleans that can both be true
		variant: { default: 'bg-card', sunk: 'bg-muted' },
		size: { default: 'p-6', compact: 'p-3' }
	},
	defaultVariants: { variant: 'default', size: 'default' }
});

export function Card({ className, variant, size, ...props }: ComponentProps<'div'> & VariantProps<typeof cardVariants>) {
	return <div data-slot="card" data-variant={variant ?? 'default'} className={cn(cardVariants({ variant, size }), className)} {...props} />;
}

export function CardHeader({ className, ...props }: ComponentProps<'div'>) {
	return <div data-slot="card-header" className={cn('flex items-start gap-2', className)} {...props} />;
}

export function CardTitle({ className, ...props }: ComponentProps<'h3'>) {
	return <h3 data-slot="card-title" className={cn('font-semibold leading-none', className)} {...props} />;
}

export function CardDescription({ className, ...props }: ComponentProps<'p'>) {
	return <p data-slot="card-description" className={cn('text-muted-foreground text-sm', className)} {...props} />;
}

export function CardAction({ className, ...props }: ComponentProps<'div'>) {
	return <div data-slot="card-action" className={cn('ms-auto', className)} {...props} />;
}

export function CardFooter({ className, ...props }: ComponentProps<'div'>) {
	return <div data-slot="card-footer" className={cn('flex items-center', className)} {...props} />;
}

// The next idea needs no new prop: the caller puts it where it belongs.
export const usage = (
	<Card size="compact" aria-labelledby="invoice-1042">
		<CardHeader>
			<CardTitle id="invoice-1042">
				<a href="/invoices/1042">Invoice 1042</a>
			</CardTitle>
			<CardDescription>Northlight Studio</CardDescription>
			<CardAction>
				<button type="button">Open</button>
			</CardAction>
		</CardHeader>
		<CardFooter>Due 8 Dec</CardFooter>
	</Card>
);
```

The helper both import, written out:

```ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Classes merged, the later one winning: the caller's `class` goes last. */
export const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));
```

In Svelte 5 a part looks the same. The root, with its kinds:

```svelte
<script lang="ts" module>
	import { tv, type VariantProps } from 'tailwind-variants';

	export const cardVariants = tv({
		base: 'flex flex-col gap-4 rounded-xl border',
		variants: {
			variant: { default: 'bg-card', sunk: 'bg-muted' },
			size: { default: 'p-6', compact: 'p-3' }
		},
		defaultVariants: { variant: 'default', size: 'default' }
	});

	export type CardVariants = VariantProps<typeof cardVariants>;
</script>

<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from './cn.js';

	let {
		ref = $bindable(null),
		class: className,
		variant = 'default',
		size = 'default',
		children,
		...restProps
	}: HTMLAttributes<HTMLDivElement> & CardVariants & { ref?: HTMLDivElement | null } = $props();
</script>

<div
	bind:this={ref}
	data-slot="card"
	data-variant={variant}
	class={cn(cardVariants({ variant, size }), className)}
	{...restProps}
>
	{@render children?.()}
</div>
```

One of its parts:

```svelte
<script lang="ts">
	import type { HTMLAttributes } from 'svelte/elements';
	import { cn } from './cn.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: HTMLAttributes<HTMLHeadingElement> & { ref?: HTMLHeadingElement | null } = $props();
</script>

<h3 bind:this={ref} data-slot="card-title" class={cn('leading-none font-semibold', className)} {...restProps}>
	{@render children?.()}
</h3>
```

And the folder's index, which gives each part a short name for `Card.Title` and a full one for
a single import:

```ts
import Root from './card.svelte';
import Title from './card-title.svelte';

export { Root, Title, Root as Card, Title as CardTitle };
```

## The rules a part follows

1. **A part is one element.** Its props are that element's own (`ComponentProps<'div'>`,
   `HTMLAttributes<HTMLDivElement>`) and its kinds, nothing else.
2. **The caller's class goes last** in the merge, so the caller wins.
3. **Everything else passes through** to the element: `id`, `aria-*`, `data-*`, events.
4. **The element can be reached:** `ref` is a prop in React 19, and `bind:ref` in Svelte.
5. **It names itself:** `data-slot` says which part it is, `data-variant` which kind. State
   stands on the element too (`data-state`, `aria-expanded`), so a style from outside needs no
   prop.
6. **Kinds are a closed list with a default.** A wrong one fails to compile: in the check for
   this file, `variant="overdue"` was refused in React and `size="huge"` in Svelte.
7. **A part that needs the root's kind reads it from the root** (a context, or a selector on the
   root's `data-variant`), never from a prop of its own that could disagree.
8. **Content is children.** No `title="…"`, no `items={[…]}`, no prop that switches another
   part on.
9. **One folder per unit,** with an index. What it imports from outside its folder is short and
   named: the class helper, the primitive under it.
10. **Its kinds are exported** beside the part (`cardVariants`), so their look can be put on
    another element without a prop for it.
11. **The root's doc comment shows the family composed,** as a caller writes it.

## When parts are too much

Parts have a price: every invoice card in an app writes the same six lines. The answer is not a
shorter part. The library stays in parts, and the app writes its own short form once: a wrapper
that knows what an invoice is, takes `invoice` as its one prop and composes the parts with the
app's own words. A prop like that is right there and wrong in the library. It is the same answer
as in `written-out.md`: the library is long, and the short form is the app's.

## The traps of this half

### A prop per idea

- **You see:** `title`, `subtitle`, `icon`, `actionLabel`, `onAction`, `showFooter`. Each new
  screen adds one, and still can't put a badge beside the title.
- **Why:** the component decides where everything goes, so every wish has to pass through it.
- **Fix:** a part for each place something can go. The caller puts things there.

### Booleans that can contradict

- **You see:** `<Button primary danger>`, `<Card compact large>`, and code inside that decides
  which one wins.
- **Fix:** one prop per question, with a closed list of answers: `variant`, `size`.

### A part that swallows its element

- **You see:** a class from the caller that has no effect, an `aria-label` that never reaches
  the element, a `ref` that is null.
- **Fix:** rules 2 to 4.

### Styling through props

- **You see:** `titleClassName`, `iconColor`, `headerPadding`: a prop for every style someone
  needed once.
- **Fix:** the part names itself and its state on its element, and takes a class. The caller
  styles `[data-slot=card-title]` or passes a class to the part itself.

### A wrapper around a wrapper

- **You see:** `MyDialog` around the library's dialog, passing on eight of its thirty props. The
  ninth is needed next week.
- **Fix:** where the code is the project's own, change it there. Where it isn't, use it
  directly, and wrap only to say what something means in the app (the short form above).

### An app's meaning in a generic part

- **You see:** `variant="overdue"`, `tone="premium"`, an `invoice` prop on a card that should
  serve any content.
- **Fix:** the part's kinds are named after how they look or how heavy they are. What a look
  means in this app is said by the app's wrapper.

### A unit that can't be taken alone

- **You see:** to use the date picker, five other folders have to come too, or one file holds
  four families.
- **Fix:** one folder per unit, and a short, named list of what it needs from outside.

## Sources

- shadcn/ui, "Introduction" (ui.shadcn.com/docs): not a component library; Open Code,
  Composition, Distribution, Beautiful Defaults, AI-Ready. "registry-item.json" in its registry
  docs.
- shadcn/ui changelog: "February 2025 - Tailwind v4" (`data-slot` on every primitive, no
  `forwardRef`), "July 2026 - Base UI as the Default", "September 2026 - cn". Component source
  read at CLI version 4.23.
- shadcn-svelte 1.8, docs and source: built on Bits UI; a folder imported as a namespace
  (`Dialog.Root`), its index with short and full names; `tv`, `cn`, `...restProps`, `ref`.
- Bits UI, "Child Snippet". Base UI, "Composition" (the `render` prop). Radix Primitives,
  "Composition" (`asChild`), and its Dialog and Accordion references for the state props.
- class-variance-authority 0.7, "Variants" and "API Reference".
- components.build, Hayden Bleasel and shadcn: Composition, Types, Data Attributes, State,
  Styling, asChild.
- Vercel, skill `vercel-composition-patterns` (January 2026): eight rules for React, the first
  of them against boolean props that switch behaviour.
- Kent C. Dodds, "React Hooks: Compound Components" (2019); he credits Ryan Florence with the
  pattern. Ariya Hidayat, "The Pitfalls of Boolean Trap" (2011).
- React, "Sharing State Between Components": controlled and uncontrolled. Svelte, "$bindable".
