<script lang="ts">
	import Frame from '../frame.svelte';
	import Tablist from '../tablist.svelte';
	import { pageContent, pageSkill } from './skill.svelte';

	/**
	 * The skill's base code, running: each example the catalogue names, in a phone-wide window and a
	 * desktop-wide one. Side by side at one scale where the page has the room; otherwise the phone
	 * at its real size above the desktop. The frames show the files an agent copies, and a link in
	 * an example leads to its next page. The same files are real pages under /demos, where the
	 * browser's own Back and the example's scripts work too.
	 */
	const current = pageSkill();
	const s = $derived(current());
	// the files themselves: the examples and the stylesheets beside them
	const content = pageContent();
	const assets = $derived(content().assets);

	const id = $props.id();
	const demos = $derived(s.demos ?? []);
	const tabs = $derived(demos.map((demo, i) => ({ value: String(i), label: demo.label })));
	let shown = $state('0');
	const demo = $derived(demos[Number(shown)] ?? demos[0]);

	// Every HTML file beside the example, as one document for a frame: the stylesheets it links
	// written into it, its scripts left out. A frame here runs no script, and the browser inside
	// Claude's desktop app loads no address into a frame at all.
	const folder = $derived(demo ? demo.file.slice(0, demo.file.lastIndexOf('/') + 1) : '');
	const pages = $derived.by(() => {
		const beside = new Map(assets.filter((a) => a.path.startsWith(folder)).map((a) => [a.path.slice(folder.length), a.code]));
		const whole = (html: string) =>
			html
				.replace(/<link rel="stylesheet" href="([^":]+)"\s*\/?>/g, (link, href) =>
					beside.has(href) ? `<style>\n${beside.get(href)}</style>` : link
				)
				.replace(/[ \t]*<script\b[^>]*><\/script>\n?/g, '');
		return Object.fromEntries(
			assets.filter((a) => a.path.startsWith(folder) && a.path.endsWith('.html')).map((a) => [a.path, whole(a.code)])
		);
	});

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
						{#key demo.file}
							<Frame
								{pages}
								start={demo.file}
								width={size.width}
								height={size.height}
								title="{demo.label}, {size.name.toLowerCase()}"
							/>
						{/key}
						<figcaption class="text-muted-foreground font-mono text-xs">{size.name}, {size.width} wide</figcaption>
					</figure>
				{/each}
			</div>
		</div>
		<p class="text-muted-foreground m-0 max-w-prose text-sm">
			The same file in two windows, as the skill ships it:
			<code class="font-mono text-[0.85em]">{demo.file}</code>. Scroll each and follow its links.
			<a
				href="/demos/{s.name}/{demo.file}"
				class="text-foreground decoration-border hover:decoration-foreground underline underline-offset-4"
				>Open it on its own</a
			>
			to use it with the browser's Back.
		</p>
	</section>
{/if}
