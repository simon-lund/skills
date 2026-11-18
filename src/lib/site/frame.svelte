<script lang="ts">
	import { cn } from '#lib/utils.js';

	interface Props {
		/** The document to show, whole. */
		html: string;
		/** The window it is shown in, in CSS pixels. A size class is a width, so this decides which one the document sees. */
		width: number;
		height: number;
		/** What it shows, for assistive tech. */
		title: string;
		class?: string;
	}

	let { html, width, height, title, class: className }: Props = $props();

	// The document is laid out at its real size and scaled down to the room it gets. Shrinking the
	// frame instead would change the width the document sees, and with it the size class.
	let room = $state(0);
	const scale = $derived(room ? Math.min(1, room / width) : 1);
</script>

<!-- the box keeps the window's proportions, so nothing moves when the scale is known -->
<div
	bind:clientWidth={room}
	class={cn('w-full overflow-hidden rounded-lg', className)}
	style:max-width="{width}px"
	style:aspect-ratio="{width} / {height}"
>
	<!-- sandbox: an example runs no script and sends no form -->
	<iframe
		{title}
		srcdoc={html}
		sandbox=""
		{width}
		{height}
		class="block origin-top-left border-0"
		style:transform="scale({scale})"
	></iframe>
</div>
