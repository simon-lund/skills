<script lang="ts">
	import { Figure, FigureCase, FigureStage, FigureCaption } from '#lib/site/figure/index.js';

	const documents = ['Contract', 'Invoice, March', 'Certificate'];
</script>

<!-- Three documents, the second one's download failed. `local`: the row says so itself. -->
{#snippet screen(local: boolean)}
	<div class="bg-background flex w-56 flex-col rounded-2xl p-4">
		{#if !local}
			<p class="bg-destructive/10 text-destructive m-0 mb-2 rounded-lg px-3 py-2 text-xs">Something went wrong.</p>
		{/if}
		{#each documents as name, i (name)}
			{@const failed = local && i === 1}
			<div class="flex items-center justify-between gap-3 py-2">
				<span class="flex min-w-0 flex-col">
					<span class="text-sm">{name}</span>
					{#if failed}<span class="text-destructive text-xs">Couldn't download.</span>{/if}
				</span>
				{#if failed}
					<span class="decoration-primary text-sm font-medium underline decoration-2 underline-offset-4">Retry</span>
				{:else}
					<span class="text-muted-foreground text-sm">Download</span>
				{/if}
			</div>
		{/each}
	</div>
{/snippet}

<Figure>
	<FigureCase kind="dont">
		<FigureStage>{@render screen(false)}</FigureStage>
		<FigureCaption>put one row's failure in a banner for the whole page. Which document failed, and what now?</FigureCaption>
	</FigureCase>
	<FigureCase kind="do">
		<FigureStage>{@render screen(true)}</FigureStage>
		<FigureCaption>show the error on the row that failed, with its retry.</FigureCaption>
	</FigureCase>
</Figure>
