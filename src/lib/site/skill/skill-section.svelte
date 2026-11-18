<script lang="ts">
	import type { Snippet } from 'svelte';

	/** One section of the page under an h2: Install, Why it exists, The skill. Its text reads like the manifest's. */
	let { title, children }: { title: string; children: Snippet } = $props();

	const slug = $derived(title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''));
</script>

<section class="flex scroll-mt-6 flex-col gap-4" id={slug}>
	<h2 class="text-2xl">{title}</h2>
	<div class="prose">
		{@render children()}
	</div>
</section>
