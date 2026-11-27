<script lang="ts">
	import { Figure, FigureCase, FigureStage, FigureCaption } from '#lib/site/figure/index.js';

	const props = ['title', 'subtitle', 'icon', 'actionLabel', 'onAction', 'showFooter', 'footerText', 'compact', 'danger'];
</script>

<!-- One part of a family: an outline with its name, and whatever the caller puts inside it. -->
{#snippet part(name: string, inner?: import('svelte').Snippet)}
	<div class="border-border flex flex-col gap-1.5 rounded-md border p-1.5">
		<span class="text-muted-foreground font-mono text-[0.625rem] leading-none">{name}</span>
		{@render inner?.()}
	</div>
{/snippet}

<Figure>
	<FigureCase kind="dont">
		<FigureStage>
			<!-- one component, and a prop for every idea anyone has had about it -->
			<div class="bg-background flex w-44 flex-col gap-1 rounded-xl p-3 font-mono text-[0.625rem] leading-tight">
				<span class="text-foreground">&lt;Card</span>
				{#each props as prop (prop)}
					<span class="text-muted-foreground ps-3">{prop}</span>
				{/each}
				<span class="text-foreground">/&gt;</span>
			</div>
		</FigureStage>
		<FigureCaption>add a prop for every idea. The tenth idea is a tenth prop, and none of them can go where the caller needs it.</FigureCaption>
	</FigureCase>
	<FigureCase kind="do">
		<FigureStage>
			<!-- the same card as parts: each place something can go is a part of its own -->
			<div class="bg-background w-44 rounded-xl p-3">
				{#snippet header()}
					{@render part('CardTitle')}
					{@render part('CardDescription')}
					{@render part('CardAction')}
				{/snippet}
				{#snippet card()}
					{@render part('CardHeader', header)}
					{@render part('CardFooter')}
				{/snippet}
				{@render part('Card', card)}
			</div>
		</FigureStage>
		<FigureCaption>give each place its own part. The next idea is something the caller puts in, and the card doesn't change.</FigureCaption>
	</FigureCase>
</Figure>
