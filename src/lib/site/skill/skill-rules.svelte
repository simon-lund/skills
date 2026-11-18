<script lang="ts">
	import type { Rule } from '../types.js';
	import { pageSkill } from './skill.svelte';

	/** The rules of the manifest the skill applies, each leading to its place on the front page. */
	const current = pageSkill();
	const s = $derived(current());

	// "2. Reduction until it breaks" is a step of the process; here it is only a place to go to
	const place = (r: Rule) => (r.group ?? r.part).replace(/^\d+\.\s*/, '');
</script>

{#if s.rules === 'all'}
	<p>
		All of them. It reads <a href="/">the manifest</a> whole every time it runs, so a rule added there
		is applied from then on.
	</p>
{:else}
	<ul class="m-0 flex max-w-none list-none flex-col gap-4 p-0">
		{#each s.rules as r (r.id)}
			<li class="flex max-w-prose flex-col gap-1">
				<p>
					{#if r.kind !== 'point'}<strong>{r.kind === 'do' ? 'Do' : "Don't"}</strong>{/if}
					{@html r.html}
				</p>
				<p class="text-muted-foreground text-xs">
					<a href="/#{r.id}">Manifest: {place(r)}</a>
				</p>
			</li>
		{/each}
	</ul>
{/if}
