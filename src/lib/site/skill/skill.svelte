<script lang="ts" module>
	import { getContext } from 'svelte';
	import type { Skill } from '../library.js';
	import type { SkillContent } from '../types.js';

	const SKILL = Symbol('skill');
	const CONTENT = Symbol('content');

	/** The skill of the page a part stands on, as a getter. Call it while the part is set up. */
	export const pageSkill = () => getContext<() => Skill>(SKILL);

	/** What that skill's files hold (its text, the base code it ships), as a getter of the same kind. */
	export const pageContent = () => getContext<() => SkillContent>(CONTENT);
</script>

<script lang="ts">
	import { setContext, type Snippet } from 'svelte';
	import { skill } from '../library.js';

	interface Props {
		/**
		 * What the skill's files hold: the page's own import of `virtual:skills/<name>`, so the page
		 * carries this skill's files and no other's. Its name says which skill the page shows: the
		 * folder in skills/ and the entry in the catalogue.
		 */
		content: SkillContent;
		children: Snippet;
	}

	let { content, children }: Props = $props();

	const s = $derived(skill(content.name));
	setContext(SKILL, () => s);
	setContext(CONTENT, () => content);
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
