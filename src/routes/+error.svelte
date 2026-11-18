<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>Not here · skills.simon-lund.com</title>
</svelte:head>

<!-- the one state besides the pages themselves: an address that leads nowhere, with the way back -->
<div class="flex max-w-prose flex-col gap-3">
	<h1 class="text-4xl">{page.status === 404 ? 'There is no page here.' : 'This page could not be shown.'}</h1>
	<p class="text-muted-foreground m-0">
		{#if page.status === 404}
			A skill may have been renamed. The
			<a href="/" class="decoration-border hover:decoration-foreground text-foreground underline underline-offset-4">manifest</a>
			lists every skill at its end.
		{:else}
			Something failed while loading it. Reload the page, or start again from the
			<a href="/" class="decoration-border hover:decoration-foreground text-foreground underline underline-offset-4">manifest</a>.
		{/if}
	</p>
</div>
