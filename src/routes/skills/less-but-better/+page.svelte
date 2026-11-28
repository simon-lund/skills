<script lang="ts">
	import { Skill, SkillTrigger, SkillSection, SkillInstall, SkillRules, SkillText } from '#lib/site/skill/index.js';
	import content from 'virtual:skills/less-but-better';
</script>

<Skill {content}>
	<SkillTrigger />

	<SkillSection title="Install">
		<SkillInstall />
	</SkillSection>

	<SkillSection title="Why it exists">
		<p>
			Left alone, an agent builds the stock look: a component library's defaults, the stock typeface,
			a card with a grey border around everything. The manifest's first step names that: defaults are
			not an idea.
		</p>
		<p>
			This skill makes the agent run the manifest's four steps on the real thing, at phone size and at
			tablet-and-up size, and write each answer down. The rules don't live in the skill. It reads the
			manifest every time, so changing the manifest changes every design that follows.
		</p>
	</SkillSection>

	<SkillSection title="Where it came from">
		<p>
			I wrote it on 4 November 2026, with the first draft of the manifest. Each of the manifest's dos
			and don'ts came from a mistake I saw once and don't want to see again. A rule found once and not
			written down gets found again, so the skill ends by proposing new rules back to the manifest.
		</p>
	</SkillSection>

	<SkillSection title="The rules behind it">
		<SkillRules />
	</SkillSection>

	<SkillSection title="How to tell it works">
		<ul>
			<li>
				Before any code, it states the organising idea in one sentence, the grid and spacing rhythm,
				the type scale, and the one colour with its meaning.
			</li>
			<li>It decides phones and tablets-and-up separately, and says what the phone leaves out on purpose.</li>
			<li>It looks at renders of every state, never at the code alone.</li>
			<li>A review reports findings by step, each with the change to make, and doesn't hedge.</li>
		</ul>
	</SkillSection>

	<SkillSection title="The skill">
		<SkillText />
	</SkillSection>
</Skill>
