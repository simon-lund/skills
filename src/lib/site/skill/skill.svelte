<script lang="ts" module>
	import { getContext } from 'svelte';
	import type { Skill } from '../library.js';

	const SKILL = Symbol('skill');

	/** The skill of the page a part stands on, as a getter. Call it while the part is set up. */
	export const pageSkill = () => getContext<() => Skill>(SKILL);
</script>

<script lang="ts">
	import { setContext, type Snippet } from 'svelte';
	import { skill } from '../library.js';

	interface Props {
		/** The skill's name: its folder in skills/ and its entry in the catalogue. */
		name: string;
		children: Snippet;
	}

	let { name, children }: Props = $props();

	const s = $derived(skill(name));
	setContext(SKILL, () => s);
</script>

<svelte:head>
	<title>{s.name} · skills.simon-lund.com</title>
	<meta name="description" content={s.tagline} />
</svelte:head>

<article class="flex flex-col gap-12">
	<header class="flex flex-col gap-2">
		<h1 class="text-4xl">{s.name}</h1>
		<p class="text-muted-foreground m-0 max-w-prose text-lg">{s.tagline}</p>
	</header>
	{@render children()}
</article>
