<script lang="ts">
	import { cn } from '#lib/utils.js';

	interface Props {
		/** The example's pages: a path, as its links name it, to the whole document. */
		pages: Record<string, string>;
		/** The page it opens on. */
		start: string;
		/** The window it is shown in, in CSS pixels. A size class is a width, so this decides which one the document sees. */
		width: number;
		height: number;
		/** What it shows, for assistive tech. */
		title: string;
		class?: string;
	}

	let { pages, start, width, height, title, class: className }: Props = $props();

	// The document is laid out at its real size and scaled down to the room it gets. Shrinking the
	// frame instead would change the width the document sees, and with it the size class.
	let room = $state(0);
	const scale = $derived(room ? Math.min(1, room / width) : 1);

	// The page that shows. A link inside the frame to another of the example's pages changes it;
	// the frame itself never loads an address, which not every browser lets a frame do.
	// svelte-ignore state_referenced_locally
	let at = $state(start);
	let frame = $state<HTMLIFrameElement>();

	function follow(event: MouseEvent) {
		const link = (event.target as Element | null)?.closest?.('a[href]');
		const href = link?.getAttribute('href');
		// a jump inside the page is the frame's own business
		if (!href || href.startsWith('#')) return;
		event.preventDefault();
		const to = new URL(href, `http://frame/${at}`).pathname.slice(1);
		if (to in pages) at = to;
	}

	// The example follows the system's light or dark; here it has to follow the site's switch
	// instead, which the frame's own colour scheme carries.
	function tint() {
		const inside = frame?.contentDocument?.documentElement;
		if (frame && inside) inside.style.colorScheme = getComputedStyle(frame).colorScheme;
	}

	// every document the frame shows is new, so it gets the listener and the scheme again
	function watch() {
		frame?.contentDocument?.addEventListener('click', follow);
		tint();
	}

	$effect(() => {
		const theme = new MutationObserver(tint);
		theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
		return () => theme.disconnect();
	});
</script>

<!-- the box keeps the window's proportions, so nothing moves when the scale is known -->
<div
	bind:clientWidth={room}
	class={cn('w-full overflow-hidden rounded-lg', className)}
	style:max-width="{width}px"
	style:aspect-ratio="{width} / {height}"
>
	<!-- sandbox: an example runs no script and sends no form; allow-same-origin only lets this
	     page hear the clicks on its links -->
	<iframe
		bind:this={frame}
		{title}
		srcdoc={pages[at]}
		sandbox="allow-same-origin"
		onload={watch}
		{width}
		{height}
		class="block origin-top-left border-0"
		style:transform="scale({scale})"
	></iframe>
</div>
