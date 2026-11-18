<script lang="ts">
	import { Figure, FigureCase, FigureStage, FigureCaption } from '#lib/site/figure/index.js';
</script>

<!-- An app's window: places on the side, a bar, content. `inner`: the content has a scrollbar of
     its own beside the window's. -->
{#snippet frame(inner: boolean)}
	<div class="bg-background flex h-40 w-64 overflow-hidden rounded-lg">
		<div class="bg-muted/60 flex w-14 shrink-0 flex-col gap-1.5 p-2">
			<span class="bg-input h-2 rounded-full"></span>
			<span class="bg-border h-2 w-4/5 rounded-full"></span>
			<span class="bg-border h-2 w-3/5 rounded-full"></span>
		</div>
		<div class="flex min-w-0 flex-1 flex-col">
			<div class="border-border flex h-7 shrink-0 items-center border-b px-3">
				<span class="bg-foreground h-2 w-12 rounded-full"></span>
			</div>
			<div class="flex min-h-0 flex-1">
				<div class="flex min-w-0 flex-1 flex-col gap-2 p-3">
					<span class="bg-border h-2 rounded-full"></span>
					<span class="bg-border h-2 w-11/12 rounded-full"></span>
					<span class="bg-border h-2 w-4/5 rounded-full"></span>
					<span class="bg-border h-2 rounded-full"></span>
					<span class="bg-border h-2 w-3/5 rounded-full"></span>
					<span class="bg-border h-2 w-11/12 rounded-full"></span>
				</div>
				{#if inner}
					<!-- the content's own scrollbar -->
					<div class="bg-muted/60 w-2 shrink-0 p-px">
						<span class="bg-input block h-8 rounded-full"></span>
					</div>
				{/if}
			</div>
		</div>
		<!-- the window's scrollbar -->
		<div class="bg-muted/60 w-2 shrink-0 p-px">
			<span class={['bg-input block rounded-full', inner ? 'mt-10 h-14' : 'h-14']}></span>
		</div>
	</div>
{/snippet}

<Figure>
	<FigureCase kind="dont">
		<FigureStage>{@render frame(true)}</FigureStage>
		<FigureCaption>let the window and the content both scroll. The wheel moves one, then the other, and the bar leaves with the page.</FigureCaption>
	</FigureCase>
	<FigureCase kind="do">
		<FigureStage>{@render frame(false)}</FigureStage>
		<FigureCaption>decide which one scrolls: the page, or one part of a window that stays put.</FigureCaption>
	</FigureCase>
</Figure>
