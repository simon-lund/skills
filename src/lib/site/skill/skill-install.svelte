<script lang="ts">
	import { REPOSITORY } from '../catalogue.js';
	import Code from '../code.svelte';
	import Tablist from '../tablist.svelte';
	import { pageSkill } from './skill.svelte';

	/** How to get the skill: with the skills CLI, or its folder by hand. Then its licence, if it names one. */
	const current = pageSkill();
	const s = $derived(current());

	const id = $props.id();
	const tabs = [
		{ value: 'cli', label: 'Command' },
		{ value: 'manual', label: 'Manual' }
	];
	let view = $state('cli');

	const add = $derived(`npx skills add ${REPOSITORY} --skill ${s.name}`);
	const clone = `git clone https://github.com/${REPOSITORY}.git`;
	const copy = $derived(`cp -r skills/skills/${s.name} ~/.claude/skills/`);
</script>

<div class="flex flex-col gap-3">
	<Tablist {tabs} bind:value={view} {id} label="Install with the command or by hand" class="self-start" />

	<div role="tabpanel" id="{id}-cli" aria-labelledby="{id}-cli-tab" hidden={view !== 'cli'} class="flex flex-col gap-3">
		<Code code={add} label="install command" />
		<p class="text-muted-foreground text-sm">
			The <a href="https://github.com/vercel-labs/skills">skills CLI</a> puts it where your agent reads
			skills: Claude Code, Codex, Cursor and the others it knows. <code>npx skills update</code> brings
			in a later version.
		</p>
	</div>

	<div role="tabpanel" id="{id}-manual" aria-labelledby="{id}-manual-tab" hidden={view !== 'manual'}>
		<ol class="m-0 flex max-w-none list-none flex-col gap-6 p-0 [counter-reset:step]">
			<li class="step flex flex-col gap-3">
				<p>Clone the repository:</p>
				<Code code={clone} label="clone command" />
			</li>
			<li class="step flex flex-col gap-3">
				<p>Copy the skill's folder to where your agent reads skills. For Claude Code:</p>
				<Code code={copy} label="copy command" />
			</li>
			<li class="step flex flex-col gap-3">
				<p>
					The folder holds {s.files.length === 1 ? 'one file' : `${s.files.length} files`}:
					{#each s.files as file, i (file)}{#if i}{', '}{/if}<code>{file}</code>{/each}.
				</p>
			</li>
		</ol>
	</div>

	<!-- under either way of getting it: what a person may do with what they took -->
	{#if s.license}
		<p class="text-muted-foreground text-sm">
			Free to use, change and pass on under the
			<a href="https://github.com/{REPOSITORY}/blob/main/LICENSE">{s.license} licence</a>.
		</p>
	{/if}
</div>

<style>
	/* the steps are numbered in a small circle on the line, as on the registry's pages */
	.step {
		counter-increment: step;
		position: relative;
		padding-left: 2.25rem;
	}
	.step::before {
		content: counter(step);
		position: absolute;
		left: 0;
		top: 0;
		width: 1.5rem;
		height: 1.5rem;
		display: grid;
		place-items: center;
		border-radius: 9999px;
		background: var(--muted);
		color: var(--foreground);
		font-size: 0.75rem;
		font-family: var(--font-mono);
	}
</style>
