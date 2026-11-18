<script lang="ts">
	import { Figure, FigureCase, FigureStage, FigureCaption } from '#lib/site/figure/index.js';
</script>

<!-- A shape inside a shape, 16px apart. The outer radius is 32px in both; only the inner one differs. -->
{#snippet nest(inner: string, measure: string)}
	<div class="flex flex-col items-center gap-3">
		<div class="bg-background rounded-[32px] p-4">
			<div class="bg-input h-20 w-36" style:border-radius={inner}></div>
		</div>
		<span class="text-muted-foreground font-mono text-xs">{measure}</span>
	</div>
{/snippet}

<Figure>
	<FigureCase kind="dont">
		<FigureStage>{@render nest('32px', 'outer 32, inner 32')}</FigureStage>
		<FigureCaption>give both shapes the same radius. The band between them swells at every corner.</FigureCaption>
	</FigureCase>
	<FigureCase kind="do">
		<FigureStage>{@render nest('16px', 'outer 32 = inner 16 + gap 16')}</FigureStage>
		<FigureCaption>keep the radii concentric, so the band is the same width all the way round.</FigureCaption>
	</FigureCase>
</Figure>
