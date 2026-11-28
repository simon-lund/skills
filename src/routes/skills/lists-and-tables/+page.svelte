<script lang="ts">
	import FitNotSqueeze from '#lib/figures/fit-not-squeeze.svelte';
	import { Skill, SkillTrigger, SkillDemo, SkillSection, SkillInstall, SkillRules, SkillText } from '#lib/site/skill/index.js';
	import content from 'virtual:skills/lists-and-tables';
</script>

<Skill {content}>
	<SkillTrigger />

	<SkillDemo />

	<SkillSection title="Install">
		<SkillInstall />
	</SkillSection>

	<SkillSection title="Why it exists">
		<p>
			Most screens of an app are a set of things: tasks, messages, invoices, files. An agent gets the
			first screenshot right and the rest wrong. The table is wider than a phone, a long name pushes
			the row apart, the header scrolls away, and the empty screen says nothing.
		</p>
		<p>
			This skill decides five things first: list or table, what a row does, how the set is ordered and
			narrowed, how a long set is shown, and what each of its states says. Then it copies a base that
			is measured at phone and desktop width, with long names and large numbers in it.
		</p>
	</SkillSection>

	<SkillSection title="Where it came from">
		<p>It is the third of the patterns I asked for on 12 November 2026. Its rules were found one at a time:</p>
		<ul>
			<li>
				10 October 2026: an audit of my component library. On a phone the data table was 673 pixels of
				content in 350, and the column that names each row scrolled away with the rest. The row of page
				numbers was wider than the phone.
			</li>
			<li>
				11 October 2026, the same library with the keyboard alone: at the last page Next switched itself
				off, and the focus that was on it was gone.
			</li>
			<li>31 October 2026: "twelve dense lines are hard to read". Rows get room.</li>
			<li>
				31 October 2026: the act done most is one tap on the row itself, because opening the thing first
				was "too many steps for a simple action".
			</li>
			<li>1 November 2026: deleting a row "doesn't need a confirm, just delete it", and offer Undo.</li>
			<li>
				15 November 2026: a list whose rows sat as far apart as its groups couldn't be scanned. Rows
				close, groups apart.
			</li>
			<li>
				27 November 2026, measuring this skill's own base: with two of its seven columns dropped, the
				table made a phone of 320 pixels 346 wide and cut its names in two. Five columns need about 390.
				So the phone's table keeps three, and the status moves under the name.
			</li>
		</ul>
		<div class="max-w-2xl py-2"><FitNotSqueeze /></div>
	</SkillSection>

	<SkillSection title="The rules behind it">
		<SkillRules />
	</SkillSection>

	<SkillSection title="How to tell it works">
		<ul>
			<li>Before any markup it says whether the set is a list or a table, and what a row opens.</li>
			<li>At 320 pixels the page doesn't scroll sideways, and no word is cut in its middle.</li>
			<li>A name of 200 characters ends in an ellipsis, and the row's end stays where it was.</li>
			<li>Scroll a long table: its header stays. Scroll a wide one sideways: the first column stays.</li>
			<li>Empty and no results are two screens with different words.</li>
			<li>It names what it could not check in a desktop browser: a screen reader, and scrolling by touch.</li>
		</ul>
	</SkillSection>

	<SkillSection title="The skill">
		<SkillText />
	</SkillSection>
</Skill>
