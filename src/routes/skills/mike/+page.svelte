<script lang="ts">
	import { Skill, SkillTrigger, SkillSection, SkillInstall, SkillText } from '#lib/site/skill/index.js';
	import content from 'virtual:skills/mike';
</script>

<Skill {content}>
	<SkillTrigger />

	<SkillSection title="Install">
		<SkillInstall />
	</SkillSection>

	<SkillSection title="Why it exists">
		<p>
			People judge a product by how it is presented. Mike is a lens for that, named after Mike
			Markkula, Apple's first investor and marketing lead. His one-page memo "The Apple Marketing
			Philosophy" (1977) asks three things of any piece: empathy, focus, impute.
		</p>
		<p>
			Mike is a lens, not an impersonation. The skill says what the principles ask, in its own words,
			and never puts an invented quote in a real person's mouth.
		</p>
	</SkillSection>

	<SkillSection title="Where it came from">
		<p>
			28 October 2026, a promo video. Mike's verdict: a beautiful teaser, not yet a good ad. Empathy
			was good, since it started on the viewer's goal. Focus was weak: 19 journeys, two messages, five
			things on the end card. Impute was half there: polished motion, but silent and abstract. And the
			product never appeared.
		</p>
	</SkillSection>

	<SkillSection title="How to tell it works">
		<ul>
			<li>The verdict comes first, in one sentence, and it is honest.</li>
			<li>It watched the real thing: frames at the hook, at each turn and at the end, never a description.</li>
			<li>It counts: messages, text items on the last frame, asks, seconds before the product appears.</li>
			<li>It says what to keep, so a re-cut doesn't lose it.</li>
		</ul>
	</SkillSection>

	<SkillSection title="The skill">
		<SkillText />
	</SkillSection>
</Skill>
