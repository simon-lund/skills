<script lang="ts">
	import { cn } from '#lib/utils.js';

	interface Props {
		/** The text, copied as is. */
		text: string;
		/** What is copied, read out with the button, e.g. "install command". */
		label: string;
		class?: string;
	}

	let { text, label, class: className }: Props = $props();

	let copied = $state(false);
	let timer: ReturnType<typeof setTimeout> | undefined;

	// Copying a selection works on any click, but only inside the click itself, so it goes first:
	// the plain text in a textarea of its own. The clipboard API, which may ask for permission, is
	// the fallback.
	async function copy() {
		const area = document.createElement('textarea');
		area.value = text;
		area.setAttribute('readonly', '');
		area.style.position = 'fixed';
		area.style.opacity = '0';
		document.body.appendChild(area);
		area.select();
		let done = document.execCommand('copy');
		area.remove();
		if (!done) {
			try {
				await navigator.clipboard.writeText(text);
				done = true;
			} catch {
				// denied: the text is still there to select by hand
			}
		}
		if (!done) return;
		copied = true;
		clearTimeout(timer);
		timer = setTimeout(() => (copied = false), 1500);
	}
</script>

<button
	type="button"
	onclick={copy}
	aria-live="polite"
	aria-label={copied ? `Copied the ${label}` : `Copy the ${label}`}
	class={cn(
		'text-muted-foreground hover:text-foreground focus-visible:ring-ring rounded px-2 py-1 text-xs focus-visible:ring-2 focus-visible:outline-none',
		className
	)}
>
	{copied ? 'Copied' : 'Copy'}
</button>
