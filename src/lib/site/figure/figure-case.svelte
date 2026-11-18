<script lang="ts" module>
	export type Kind = 'do' | 'dont';
	export const KIND = Symbol('figure-case');
</script>

<script lang="ts">
	import { setContext, type Snippet } from 'svelte';

	/** One side of a figure: the mistake (`dont`) or the fix (`do`). Its caption says which. */
	let { kind, children }: { kind: Kind; children: Snippet } = $props();

	setContext(KIND, () => kind);
</script>

<div class="flex min-w-0 flex-col gap-2" data-kind={kind}>
	{@render children()}
</div>
