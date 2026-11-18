<script lang="ts">
	import { Figure, FigureCase, FigureStage, FigureCaption } from '#lib/site/figure/index.js';
</script>

<!-- The moment screen-sense came from (31 Oct 2026): the sentence named one thing, the card another. -->
{#snippet screen(task: string, when: string)}
	<div class="bg-background flex w-52 flex-col gap-4 rounded-2xl p-4">
		<p class="font-heading m-0 text-[0.9375rem] leading-snug">
			Coffee with Anna in 40 minutes. There's time to call the dentist first.
		</p>
		<div class="bg-muted flex items-center gap-3 rounded-xl p-3">
			<span class="border-primary size-5 shrink-0 rounded-full border-2"></span>
			<span class="flex min-w-0 flex-col">
				<span class="text-sm font-medium">{task}</span>
				<span class="text-muted-foreground text-xs">{when}</span>
			</span>
		</div>
	</div>
{/snippet}

<Figure>
	<FigureCase kind="dont">
		<FigureStage>{@render screen('Pay the utilities', 'Due Friday')}</FigureStage>
		<FigureCaption>let the sentence point at one thing and the card show another. That is two "one things".</FigureCaption>
	</FigureCase>
	<FigureCase kind="do">
		<FigureStage>{@render screen('Call the dentist', 'Before coffee')}</FigureStage>
		<FigureCaption>make the card the one thing the sentence points to.</FigureCaption>
	</FigureCase>
</Figure>
