<script lang="ts">
	import { getContext, type Snippet } from 'svelte';
	import { KIND, type Kind } from './figure-case.svelte';

	/** What to see in the drawing. Starts with the case's own word, Do or Don't, as the manifest's rules do. */
	let { children }: { children: Snippet } = $props();

	const kind = getContext<() => Kind>(KIND);
</script>

<p class="text-muted-foreground m-0 text-sm">
	<span class="text-foreground font-medium">{kind() === 'do' ? 'Do' : "Don't"}</span>
	{@render children()}
</p>
