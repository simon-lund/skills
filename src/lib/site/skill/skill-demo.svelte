<script lang="ts">
	import Frame from '../frame.svelte';
	import Tablist from '../tablist.svelte';
	import { pageSkill } from './skill.svelte';

	/**
	 * The skill's base code, running: each HTML example in its assets, in a phone-wide window and a
	 * desktop-wide one. Side by side at one scale where the page has the room; otherwise the phone
	 * at its real size above the desktop. The files shown are the files an agent copies.
	 */
	const current = pageSkill();
	const s = $derived(current());

	const id = $props.id();
	const tabs = $derived(s.demos.map((demo, i) => ({ value: String(i), label: demo.title })));
	let shown = $state('0');
	const demo = $derived(s.demos[Number(shown)] ?? s.demos[0]);

	// One window per size class: a phone, and the smallest common desktop width.
	const sizes = [
		{ name: 'Compact', width: 375, height: 560 },
		{ name: 'Regular', width: 1024, height: 560 }
	];
</script>

{#if demo}
	<section class="flex flex-col gap-3" aria-labelledby="{id}-title">
		<h2 id="{id}-title" class="sr-only">The base code, running</h2>
		{#if tabs.length > 1}
			<Tablist {tabs} bind:value={shown} {id} label="Which example runs" class="self-start" />
		{/if}
		<div
			role={tabs.length > 1 ? 'tabpanel' : undefined}
			id="{id}-{shown}"
			aria-labelledby={tabs.length > 1 ? `${id}-${shown}-tab` : undefined}
			class="bg-muted @container rounded-xl p-4 sm:p-6"
		>
			<!-- the columns share the windows' proportions, so both scale alike and end at one height -->
			<div class="grid gap-x-4 gap-y-6 @3xl:grid-cols-[375fr_1024fr]">
				{#each sizes as size (size.name)}
					<figure class="m-0 mx-auto flex w-full min-w-0 flex-col gap-2" style:max-width="{size.width}px">
						{#key demo.path}
							<Frame html={demo.html} width={size.width} height={size.height} title="{demo.title}, {size.name.toLowerCase()}" />
						{/key}
						<figcaption class="text-muted-foreground font-mono text-xs">{size.name}, {size.width} wide</figcaption>
					</figure>
				{/each}
			</div>
		</div>
		<p class="text-muted-foreground m-0 max-w-prose text-sm">
			The same file in two windows. Scroll inside each: this is <code class="font-mono text-[0.85em]">{demo.path}</code>
			as the skill ships it.
		</p>
	</section>
{/if}
