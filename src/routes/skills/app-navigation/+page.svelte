<script lang="ts">
	import OnePane from '#lib/figures/one-pane.svelte';
	import { Skill, SkillTrigger, SkillDemo, SkillSection, SkillInstall, SkillRules, SkillText } from '#lib/site/skill/index.js';
	import content from 'virtual:skills/app-navigation';
</script>

<Skill {content}>
	<SkillTrigger />

	<SkillDemo />

	<SkillSection title="Install">
		<SkillInstall />
	</SkillSection>

	<SkillSection title="Why it exists">
		<p>
			A person moves through an app in three ways: into something, back out of it, across to another
			place. Each has a settled answer. An agent that derives it anew breaks what a quick look never
			tests: a reload, the browser's Back, a link opened in a new tab, a phone.
		</p>
		<p>
			This skill decides three things first: the map of screens with an address for each, whether a
			step goes into a page or beside a list, and what a change does to the history. Then it copies a
			base that is tested at phone and desktop width.
		</p>
	</SkillSection>

	<SkillSection title="Where it came from">
		<p>
			It is the second of the patterns I asked for on 12 November 2026, after the frame. Its rules had
			been found one at a time before that:
		</p>
		<ul>
			<li>30 October 2026: a first-run flow had no Back. Back belongs on every step.</li>
			<li>
				October 2026: Back says where it goes, a chevron and the parent's name. On a phone that looked
				wrong, so there it is a key with the chevron alone.
			</li>
			<li>1 November 2026: Back and the title belong in one row, with the page's actions at its end.</li>
		</ul>
		<p>The manifest already had the rule for two panes: never squeeze the regular layout into a column.</p>
		<div class="max-w-2xl py-2"><OnePane /></div>
	</SkillSection>

	<SkillSection title="The rules behind it">
		<SkillRules />
	</SkillSection>

	<SkillSection title="How to tell it works">
		<ul>
			<li>Before any markup it writes the map: the places, what is under each, the address of each.</li>
			<li>Reload any screen and you are where you were.</li>
			<li>Open a page two levels down directly, and Back in the bar still leads to its parent.</li>
			<li>On a phone a list and its detail show one at a time; on a wide window side by side.</li>
			<li>It names what it could not check in a desktop browser: the back gestures of a phone.</li>
		</ul>
	</SkillSection>

	<SkillSection title="The skill">
		<SkillText />
	</SkillSection>
</Skill>
