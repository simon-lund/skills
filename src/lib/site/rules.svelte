<script lang="ts">
	import { figureOf } from '#lib/figures/index.js';
	import { appliedBy } from './library.js';
	import type { Rule } from './types.js';

	/**
	 * One list of the manifest. Every item is a rule with an anchor of its own; under it, the skills
	 * that name it and its figure, where it has one. In a list of dos and don'ts the word stands in
	 * a column of its own, so the two kinds can be told apart down the edge.
	 */
	let { rules }: { rules: Rule[] } = $props();

	const labelled = $derived(rules.some((r) => r.kind !== 'point'));
</script>

<ul class="m-0 flex list-none flex-col gap-3 p-0">
	{#each rules as r (r.id)}
		{@const by = appliedBy(r)}
		{@const Figure = figureOf(r)}
		<li id={r.id} class="flex scroll-mt-6 flex-col gap-4">
			<div class={['grid max-w-prose gap-x-3', labelled ? 'grid-cols-[3.25rem_minmax(0,1fr)]' : 'grid-cols-[0.5rem_minmax(0,1fr)]']}>
				{#if r.kind === 'point'}
					<span class="text-muted-foreground" aria-hidden="true">·</span>
				{:else}
					<span class="font-medium">{r.kind === 'do' ? 'Do' : "Don't"}</span>
				{/if}
				<div class="flex min-w-0 flex-col gap-1">
					<div class="prose"><p>{@html r.html}</p></div>
					{#if by.length}
						<p class="text-muted-foreground m-0 text-xs">
							Applied by
							{#each by as s, i (s.name)}
								{#if i}{', '}{/if}<a
									href="/skills/{s.name}"
									class="decoration-border hover:text-foreground hover:decoration-foreground underline underline-offset-4">{s.name}</a
								>
							{/each}
						</p>
					{/if}
				</div>
			</div>
			{#if Figure}
				<div class="max-w-2xl pb-3"><Figure /></div>
			{/if}
		</li>
	{/each}
</ul>
