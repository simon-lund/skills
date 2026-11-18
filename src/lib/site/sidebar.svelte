<script lang="ts">
	import { page } from '$app/state';
	import { cn } from '#lib/utils.js';
	import { skills } from './library.js';

	interface Props {
		/** Tablet and up: a column beside the content. Phone: one row of links under the header. */
		variant?: 'column' | 'row';
		class?: string;
	}

	let { variant = 'column', class: className }: Props = $props();

	const here = (href: string) => page.url.pathname === href;

	// On a phone the links are one scrolling row: keep the page you are on in view. No smooth scroll,
	// this is not a move you made.
	let row = $state<HTMLUListElement>();
	$effect(() => {
		page.url.pathname;
		if (!row) return;
		const link = row.querySelector<HTMLElement>('[aria-current=page]');
		if (link) row.scrollLeft = link.offsetLeft - row.offsetLeft - 16;
	});
</script>

{#snippet link(href: string, text: string)}
	<a
		{href}
		aria-current={here(href) ? 'page' : undefined}
		class="text-muted-foreground hover:text-foreground focus-visible:ring-ring aria-[current=page]:text-foreground aria-[current=page]:bg-muted block rounded-md px-2 py-1.5 text-sm whitespace-nowrap no-underline focus-visible:ring-2 focus-visible:outline-none aria-[current=page]:font-medium"
	>
		{text}
	</a>
{/snippet}

<nav aria-label="Manifest and skills" class={cn(variant === 'column' && 'flex max-h-[calc(100dvh-3rem)] flex-col gap-6', className)}>
	{#if variant === 'column'}
		{@render link('/', 'Manifest')}
		<div class="flex min-h-0 flex-col gap-2">
			<p class="text-muted-foreground m-0 px-2 text-xs tracking-wide uppercase">Skills</p>
			<ul class="m-0 flex min-h-0 list-none flex-col overflow-y-auto p-0 [scrollbar-width:thin]">
				{#each skills as s (s.name)}
					<li>{@render link(`/skills/${s.name}`, s.name)}</li>
				{/each}
			</ul>
		</div>
	{:else}
		<!-- the manifest first, then the skills, in one row that scrolls sideways when there are many -->
		<ul bind:this={row} class="m-0 flex list-none gap-1 overflow-x-auto p-0 [scrollbar-width:none]">
			<li class="shrink-0">{@render link('/', 'Manifest')}</li>
			{#each skills as s (s.name)}
				<li class="shrink-0">{@render link(`/skills/${s.name}`, s.name)}</li>
			{/each}
		</ul>
	{/if}
</nav>
