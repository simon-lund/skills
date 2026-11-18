<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '#lib/utils.js';

	/**
	 * The drawing of a case, on the muted surface. It is a picture of an interface, not one: nothing
	 * in it takes focus or a click, and assistive tech gets the caption instead.
	 */
	let { class: className, children }: { class?: string; children: Snippet } = $props();
</script>

<div class={cn('bg-muted flex min-h-56 items-center justify-center rounded-xl p-6', className)} inert aria-hidden="true">
	{@render children()}
</div>
