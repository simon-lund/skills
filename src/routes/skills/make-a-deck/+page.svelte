<script lang="ts">
	import OneHeadline from '#lib/figures/one-headline.svelte';
	import { Skill, SkillTrigger, SkillSection, SkillInstall, SkillRules, SkillText } from '#lib/site/skill/index.js';
	import content from 'virtual:skills/make-a-deck';
</script>

<Skill {content}>
	<SkillTrigger />

	<SkillSection title="Install">
		<SkillInstall />
	</SkillSection>

	<SkillSection title="Why it exists">
		<p>
			A template answers where the text goes. It doesn't answer what the topic looks like. Eight decks
			built from one layout kit each passed their checks, and together they looked like one template
			filled in eight times.
		</p>
		<p>
			This skill finds the deck's form in its topic: a map product is told on its map, a command-line
			tool is driven like its prompt, a brand speaks in its own colours and type. The story and the
			checks stay the same for every deck. Only the look changes.
		</p>
	</SkillSection>

	<SkillSection title="Where it came from">
		<p>
			11 November 2026, my portfolio. I had wanted something like Prezi: individual decks that look
			good. The decks were rebuilt so that each looks like what it is about.
		</p>
		<p>
			The slide rules came out of the same review. A big number stood beside a title, two columns
			fighting each other for attention:
		</p>
		<div class="max-w-2xl py-2"><OneHeadline /></div>
		<p>
			There were small footnote lines under the copy, and a graphic made of two lists of labelled
			boxes. A wordmark ran over a picture at 918 pixels wide, the one width nobody had tested. Each
			became a rule in the skill.
		</p>
	</SkillSection>

	<SkillSection title="The rules behind it">
		<SkillRules />
	</SkillSection>

	<SkillSection title="How to tell it works">
		<ul>
			<li>You can say in one sentence why the deck looks the way it does, and the answer is about the topic.</li>
			<li>The titles alone tell the story, with a stake by the second slide and one turn.</li>
			<li>Cover the copy on any slide and the picture still reads.</li>
			<li>Squint at any slide and one thing stands out.</li>
			<li>It comes with a sources file: where every number and picture came from.</li>
		</ul>
	</SkillSection>

	<SkillSection title="The skill">
		<SkillText />
	</SkillSection>
</Skill>
