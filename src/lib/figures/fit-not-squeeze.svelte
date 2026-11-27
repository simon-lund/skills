<script lang="ts">
	import { Figure, FigureCase, FigureStage, FigureCaption } from '#lib/site/figure/index.js';
</script>

<!-- A phone showing a table of invoices. `squeezed`: every column of the desktop's table, each too
     narrow for its words. Otherwise: the name, the amount, and what else matters on a line under
     the name. -->
{#snippet phone(squeezed: boolean)}
	<div class="bg-background flex h-56 w-32 flex-col gap-2.5 overflow-hidden rounded-2xl p-2.5">
		<span class="bg-foreground h-1.5 w-10 rounded-full"></span>
		{#each [0, 1, 2, 3] as row (row)}
			{#if squeezed}
				<!-- six columns: every word broken over two or three lines -->
				<div class="border-border grid grid-cols-6 gap-1 border-t pt-2">
					{#each [0, 1, 2, 3, 4, 5] as cell (cell)}
						<div class="flex flex-col gap-1">
							<span class="bg-input h-1 rounded-full"></span>
							<span class="bg-input h-1 w-2/3 rounded-full"></span>
							{#if (cell + row) % 2}<span class="bg-input h-1 w-1/2 rounded-full"></span>{/if}
						</div>
					{/each}
				</div>
			{:else}
				<div class="border-border flex items-start gap-2 border-t pt-2">
					<div class="flex min-w-0 flex-1 flex-col gap-1.5">
						<span class="bg-foreground h-1.5 rounded-full" style:width="{[70, 52, 86, 60][row]}%"></span>
						<span class="bg-input h-1 rounded-full" style:width="{[40, 58, 34, 46][row]}%"></span>
					</div>
					<!-- the number, on the trailing edge -->
					<span class="bg-primary h-1.5 shrink-0 rounded-full" style:width="{[1.5, 1, 1.75, 1.25][row]}rem"></span>
				</div>
			{/if}
		{/each}
	</div>
{/snippet}

<Figure>
	<FigureCase kind="dont">
		<FigureStage>{@render phone(true)}</FigureStage>
		<FigureCaption>squeeze the desktop's columns into a phone. Every word breaks, and no column can be read down.</FigureCaption>
	</FigureCase>
	<FigureCase kind="do">
		<FigureStage>{@render phone(false)}</FigureStage>
		<FigureCaption>keep what tells the rows apart and the one number. The rest moves under the name or to the row's page.</FigureCaption>
	</FigureCase>
</Figure>
