<script lang="ts">
	import { pageSkill } from './skill.svelte';

	/**
	 * The skill's description, large, under the title: the one part of a skill an agent always has
	 * in view, and what it decides by whether to load the rest.
	 */
	const current = pageSkill();
	const s = $derived(current());
</script>

<section class="bg-muted flex flex-col gap-3 rounded-xl p-5 sm:p-8" aria-labelledby="trigger">
	<h2 id="trigger" class="text-muted-foreground m-0 font-sans text-xs tracking-wide uppercase">When an agent loads it</h2>
	<p class="m-0 max-w-prose">{s.description}</p>
</section>
