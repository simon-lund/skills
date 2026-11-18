<script lang="ts">
	import { credits, REPOSITORY } from '#lib/site/catalogue.js';
	import Code from '#lib/site/code.svelte';
	import { manifest, skills } from '#lib/site/library.js';
	import Rules from '#lib/site/rules.svelte';
</script>

<svelte:head>
	<title>{manifest.title} · skills.simon-lund.com</title>
	<meta name="description" content="A design manifest, and the agent skills that apply it." />
</svelte:head>

<!-- The manifest, whole, as MANIFEST.md has it; after it, the skills that apply it. -->
<article class="flex flex-col gap-16">
	<header class="flex flex-col gap-6">
		<div class="flex flex-col gap-2">
			<h1 class="text-4xl">{manifest.title}</h1>
			<p class="text-muted-foreground m-0 text-sm">{@html manifest.byline}</p>
		</div>
		<div class="prose text-lg">{@html manifest.intro}</div>
	</header>

	{#each manifest.parts as part (part.id)}
		<section id={part.id} class="flex scroll-mt-6 flex-col gap-4">
			<h2 class="text-2xl">{part.title}</h2>
			{#each part.blocks as block, i (i)}
				{#if block.type === 'heading'}
					<h3 id={block.id} class="mt-6 scroll-mt-6 text-lg">{block.title}</h3>
				{:else if block.type === 'rules'}
					<Rules rules={block.rules} />
				{:else}
					<div class="prose">{@html block.html}</div>
				{/if}
			{/each}
		</section>
	{/each}

	<section id="skills" class="flex scroll-mt-6 flex-col gap-4">
		<h2 class="text-2xl">The skills</h2>
		<div class="prose">
			<p>
				Each skill makes a coding agent apply a part of this manifest. Install all of them with the
				skills CLI, or pick one from its page.
			</p>
		</div>
		<Code code="npx skills add {REPOSITORY}" label="install command" class="max-w-prose" />
		<ul class="m-0 flex max-w-prose list-none flex-col gap-4 p-0">
			{#each skills as s (s.name)}
				<li>
					<a
						href="/skills/{s.name}"
						class="bg-muted hover:bg-accent focus-visible:ring-ring flex h-full flex-col gap-2 rounded-xl p-5 no-underline focus-visible:ring-2 focus-visible:outline-none"
					>
						<span class="font-heading text-lg">{s.name}</span>
						<span class="text-muted-foreground text-sm">{s.tagline}</span>
					</a>
				</li>
			{/each}
		</ul>
	</section>

	<section id="made-by-others" class="flex scroll-mt-6 flex-col gap-4">
		<h2 class="text-2xl">Skills made by others</h2>
		<div class="prose">
			<p>These exist and hold up, so I use them instead of writing my own. They install from their authors.</p>
		</div>
		<ul class="m-0 flex max-w-prose list-none flex-col gap-3 p-0">
			{#each credits as c (c.name)}
				<li class="flex flex-col">
					<span>
						<span class="font-medium">{c.name}</span>
						<span class="text-muted-foreground">{c.what}</span>
					</span>
					<a
						href="https://github.com/{c.source}"
						class="text-muted-foreground decoration-border hover:text-foreground hover:decoration-foreground self-start font-mono text-xs underline underline-offset-4"
						>{c.source}</a
					>
				</li>
			{/each}
		</ul>
	</section>
</article>
