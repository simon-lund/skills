<script lang="ts">
	import { cn } from '#lib/utils.js';
	import CopyButton from './copy-button.svelte';

	interface Props {
		/** The text, shown and copied as is. */
		code: string;
		/** Read to assistive tech with the button, e.g. "install command". */
		label?: string;
		class?: string;
	}

	let { code, label = 'code', class: className }: Props = $props();
</script>

<!-- a command, not a listing: on a narrow screen it wraps instead of scrolling under the button,
     and Copy, in the top corner on the box's own surface, still copies it as one line -->
<div class={cn('bg-muted relative flex rounded-md', className)}>
	<pre class="text-foreground m-0 min-w-0 flex-1 py-3 pr-16 pl-4 font-mono text-xs [overflow-wrap:anywhere] whitespace-pre-wrap"><code>{code}</code></pre>
	<CopyButton text={code} {label} class="bg-muted absolute top-1.5 right-1.5" />
</div>
