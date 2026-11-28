<script lang="ts">
	import type { Snippet } from 'svelte';
	import CopyButton from '../copy-button.svelte';
	import { pageContent } from './skill.svelte';

	/**
	 * The skill itself, as the agent gets it: SKILL.md on a sheet, to read here or copy as it is on
	 * disk. Under it the files it reads on demand and the base code it ships, each closed until
	 * asked for.
	 */
	const current = pageContent();
	const s = $derived(current());
</script>

{#snippet file(path: string, body: Snippet)}
	<details class="bg-muted group rounded-xl">
		<summary
			class="text-muted-foreground hover:text-foreground focus-visible:ring-ring flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-5 py-3 font-mono text-xs focus-visible:ring-2 focus-visible:outline-none sm:px-8 [&::-webkit-details-marker]:hidden"
		>
			{path}
			<span class="font-sans group-open:hidden">Show</span>
			<span class="hidden font-sans group-open:inline">Close</span>
		</summary>
		{@render body()}
	</details>
{/snippet}

<div class="flex flex-col gap-3">
	<div class="bg-muted flex flex-col gap-5 rounded-xl p-5 sm:p-8">
		<div class="-mt-1 -mr-2 flex items-center justify-between gap-3">
			<span class="text-muted-foreground font-mono text-xs">SKILL.md</span>
			<CopyButton text={s.source} label="skill, as SKILL.md" />
		</div>
		<div class="prose [--chip:var(--background)]">{@html s.html}</div>
	</div>

	{#each s.references as reference (reference.path)}
		{#snippet text()}
			<div class="prose px-5 pt-2 pb-5 [--chip:var(--background)] sm:px-8 sm:pb-8">{@html reference.html}</div>
		{/snippet}
		{@render file(reference.path, text)}
	{/each}

	{#each s.assets as asset (asset.path)}
		{#snippet code()}
			<div class="relative px-5 pb-5 sm:px-8 sm:pb-8">
				<CopyButton text={asset.code} label={asset.path} class="bg-muted absolute top-0 right-3 sm:right-6" />
				<pre
					class="text-foreground m-0 max-h-[32rem] overflow-auto pt-8 font-mono text-xs [scrollbar-width:thin] [tab-size:2]"><code>{asset.code}</code></pre>
			</div>
		{/snippet}
		{@render file(asset.path, code)}
	{/each}
</div>
