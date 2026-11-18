<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '#lib/utils.js';

	/**
	 * A rule as a picture: the mistake beside the fix, the same thing drawn twice. Side by side from
	 * tablet width, one under the other on a phone. Compose it from `FigureCase`, each with a
	 * `FigureStage` (the drawing) and a `FigureCaption` (what to see in it).
	 */
	let { class: className, children }: { class?: string; children: Snippet } = $props();
</script>

<figure class={cn('m-0 grid gap-x-4 gap-y-6 sm:grid-cols-2', className)}>
	{@render children()}
</figure>
