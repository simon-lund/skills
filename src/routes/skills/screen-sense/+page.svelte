<script lang="ts">
	import OneStory from '#lib/figures/one-story.svelte';
	import { Skill, SkillTrigger, SkillSection, SkillInstall, SkillRules, SkillText } from '#lib/site/skill/index.js';
	import content from 'virtual:skills/screen-sense';
</script>

<Skill {content}>
	<SkillTrigger />

	<SkillSection title="Install">
		<SkillInstall />
	</SkillSection>

	<SkillSection title="Why it exists">
		<p>
			A screen can look finished and still say nothing coherent. Most screens that don't make sense
			were drawn as displays, with no thought for what a person does next.
		</p>
		<p>
			So this skill puts logic before looks. It writes down the moment the screen is for, lists every
			path a person can take on it, checks that the parts tell one story, and only then runs the
			design lenses.
		</p>
	</SkillSection>

	<SkillSection title="Where it came from">
		<p>
			31 October 2026, the phone on klementine.net. The sentence at the top said "Coffee with Anna in
			40 minutes. There's time to call the dentist first." The card under it said "Pay the utilities,
			due Friday".
		</p>
		<div class="max-w-2xl py-2"><OneStory /></div>
		<p>
			The same screen had more. The list showed "12:30 Lunch" while the status bar showed the
			visitor's real clock, 1:44. A new capture landed on the stack of what matters today just
			because it was new. What you typed looked like what the product answered.
		</p>
		<p>Every one of these looked good. None of them made sense.</p>
	</SkillSection>

	<SkillSection title="The rules behind it">
		<SkillRules />
	</SkillSection>

	<SkillSection title="How to tell it works">
		<ul>
			<li>Its report opens with a verdict in one sentence.</li>
			<li>
				It contains a path table: every element, what a person can do with it, how, where that leads,
				and how to undo it. Every gap is marked.
			</li>
			<li>Findings come logic first, each with the concrete fix: the new words, the new place, the cut.</li>
			<li>It names what only you can decide.</li>
		</ul>
	</SkillSection>

	<SkillSection title="The skill">
		<SkillText />
	</SkillSection>
</Skill>
