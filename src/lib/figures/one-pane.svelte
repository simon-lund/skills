<script lang="ts">
	import { Figure, FigureCase, FigureStage, FigureCaption } from '#lib/site/figure/index.js';
</script>

<!-- A phone showing a list and the thing chosen from it. `both`: the desktop's two panes, squeezed. -->
{#snippet phone(both: boolean)}
	<div class="bg-background flex h-56 w-32 overflow-hidden rounded-2xl">
		{#if both}
			<div class="border-border flex w-12 shrink-0 flex-col gap-2 border-r p-2">
				<span class="bg-foreground h-1.5 w-6 rounded-full"></span>
				<span class="bg-border mt-1 h-1.5 rounded-full"></span>
				<span class="bg-input h-1.5 rounded-full"></span>
				<span class="bg-border h-1.5 w-4/5 rounded-full"></span>
			</div>
		{/if}
		<div class="flex min-w-0 flex-1 flex-col gap-2 p-2">
			<div class="flex items-center gap-1.5">
				{#if !both}
					<!-- Back: a key with a chevron -->
					<svg viewBox="0 0 24 24" class="text-primary size-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M14 6l-6 6 6 6" /></svg>
				{/if}
				<span class="bg-foreground h-1.5 w-12 max-w-full rounded-full"></span>
			</div>
			<span class="bg-border mt-1 h-1.5 rounded-full"></span>
			<span class="bg-border h-1.5 w-11/12 rounded-full"></span>
			<span class="bg-border h-1.5 w-4/5 rounded-full"></span>
			<span class="bg-border h-1.5 rounded-full"></span>
			<span class="bg-border h-1.5 w-3/5 rounded-full"></span>
		</div>
	</div>
{/snippet}

<Figure>
	<FigureCase kind="dont">
		<FigureStage>{@render phone(true)}</FigureStage>
		<FigureCaption>squeeze the desktop's two panes into a phone. Neither has room to be read.</FigureCaption>
	</FigureCase>
	<FigureCase kind="do">
		<FigureStage>{@render phone(false)}</FigureStage>
		<FigureCaption>show one at a time. The chosen thing takes the screen, and Back leads to the list.</FigureCaption>
	</FigureCase>
</Figure>
