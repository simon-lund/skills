<script lang="ts">
	import { Figure, FigureCase, FigureStage, FigureCaption } from '#lib/site/figure/index.js';
</script>

<!-- A slide from make-a-deck's origin (11 Nov 2026): a number at display size beside the title. -->
{#snippet slide(number: 'beside' | 'under')}
	<div class="bg-background flex aspect-video w-full max-w-72 items-center gap-4 rounded-lg p-4">
		<div class="flex min-w-0 flex-1 flex-col gap-1.5">
			<span class="text-muted-foreground text-[0.5625rem] tracking-wide uppercase">Problem</span>
			<span class="font-heading text-sm leading-tight">A title that makes one claim.</span>
			<span class="bg-muted mt-1 h-1.5 w-full rounded-full"></span>
			<span class="bg-muted h-1.5 w-4/5 rounded-full"></span>
			{#if number === 'under'}
				<span class="text-muted-foreground mt-1 flex items-center gap-1.5 font-mono text-[0.625rem]">
					309 <span class="bg-muted h-1.5 w-10 rounded-full"></span>
				</span>
			{/if}
		</div>
		<div class="flex flex-1 items-center justify-center">
			{#if number === 'beside'}
				<span class="font-heading text-5xl">309</span>
			{:else}
				<!-- a picture: a route across a plan to one place -->
				<svg viewBox="0 0 96 72" class="bg-muted text-input w-full rounded-md" fill="none" stroke="currentColor" stroke-width="2">
					<path d="M12 14h28v18H12zM48 14h36v18H48zM12 42h44v16H12zM64 42h20v16H64z" />
					<path d="M20 37h50v-9" class="text-foreground" stroke-linecap="round" stroke-linejoin="round" />
					<circle cx="70" cy="23" r="4" class="text-primary" fill="currentColor" stroke="none" />
				</svg>
			{/if}
		</div>
	</div>
{/snippet}

<Figure>
	<FigureCase kind="dont">
		<FigureStage>{@render slide('beside')}</FigureStage>
		<FigureCaption>set a big number beside the title. Two pieces of large type fight for the eye.</FigureCaption>
	</FigureCase>
	<FigureCase kind="do">
		<FigureStage>{@render slide('under')}</FigureStage>
		<FigureCaption>give the slide one focal point: the title, a picture that shows it, and the number as a quiet line under the copy.</FigureCaption>
	</FigureCase>
</Figure>
