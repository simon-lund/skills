<script lang="ts">
	import OneScroller from '#lib/figures/one-scroller.svelte';
	import { Skill, SkillTrigger, SkillDemo, SkillSection, SkillInstall, SkillRules, SkillText } from '#lib/site/skill/index.js';
	import content from 'virtual:skills/app-shell';
</script>

<Skill {content}>
	<SkillTrigger />

	<SkillDemo />

	<SkillSection title="Install">
		<SkillInstall />
	</SkillSection>

	<SkillSection title="Why it exists">
		<p>
			The frame is the same in almost every app: places to go, a bar with the title, the content. It
			is written down only in pieces, so an agent derives it anew each time and gets one of a dozen
			known details wrong. Each shows only at some width, with some length of content or on a real
			phone, which is why it passes a quick look.
		</p>
		<p>
			This skill doesn't derive the frame. It decides three things (what scrolls, the places, the
			title), copies a base that is tested at phone and desktop width, and keeps every line that
			guards against one of those faults.
		</p>
	</SkillSection>

	<SkillSection title="Where it came from">
		<p>
			12 November 2026. I asked for the patterns that are standard and that nobody has written down
			in one place, with the base code, so I don't have to deal with a wrong layout just because the
			agent didn't know what to do. The frame is the first, because every other part stands on it.
		</p>
		<div class="max-w-2xl py-2"><OneScroller /></div>
		<p>Some of its lines come from moments I had already paid for:</p>
		<ul>
			<li>
				31 October 2026: the place I was in showed as a slightly lighter grey. Where you are has to
				be clear at a glance.
			</li>
			<li>
				1 November 2026: a bottom sheet was invented where Material already had the anatomy and the
				measurements. The platform's pattern comes first.
			</li>
			<li>
				11 November 2026: a picture with a set width ran past its grid column. A column of
				<code>1fr</code> doesn't hold its content back; <code>minmax(0, 1fr)</code> does.
			</li>
		</ul>
	</SkillSection>

	<SkillSection title="The rules behind it">
		<SkillRules />
	</SkillSection>

	<SkillSection title="How to tell it works">
		<ul>
			<li>Before any markup it says whether the screen is a page or a workspace, and why.</li>
			<li>Exactly one thing scrolls up and down, and the bar and the places stay.</li>
			<li>At 599 pixels wide the places are a row at the bottom; at 600 they are a column on the side.</li>
			<li>Nothing scrolls sideways at 320 pixels wide, with a long word and a long title in it.</li>
			<li>It names what it could not check in a desktop browser: safe areas, the on-screen keyboard.</li>
		</ul>
	</SkillSection>

	<SkillSection title="The skill">
		<SkillText />
	</SkillSection>
</Skill>
