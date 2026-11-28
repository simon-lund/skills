<script lang="ts">
	import PartsNotProps from '#lib/figures/parts-not-props.svelte';
	import { Skill, SkillTrigger, SkillSection, SkillInstall, SkillRules, SkillText } from '#lib/site/skill/index.js';
	import content from 'virtual:skills/api-shape';
</script>

<Skill {content}>
	<SkillTrigger />

	<SkillSection title="Install">
		<SkillInstall />
	</SkillSection>

	<SkillSection title="Why it exists">
		<p>
			The moment a piece of code is used by someone other than its author, its shape is a promise. An
			agent left alone gives it the wrong one: a component with a prop for every idea, and logic that
			does things nobody asked for.
		</p>
		<p>
			This skill takes two libraries as its models. It decides six things before any code, then checks
			the result from the side of whoever will call it.
		</p>
	</SkillSection>

	<SkillSection title="Where it came from">
		<ul>
			<li>
				10 October 2026: my component library began as a registry on shadcn-svelte. Its brief for agents
				says "Composition, not configuration", and "Prop creep is the smell that a part is missing". Its
				data table stands on TanStack's table core.
			</li>
			<li>
				27 November 2026: I called shadcn and TanStack "the libs with the best APIs I have seen in the
				wild", shadcn "for its nice modularization", TanStack "for its verbosity".
			</li>
		</ul>
		<p>
			Those two words are the skill's two halves. How it reads the second one is the skill's reading,
			and wider than the word: the caller writes out what it uses, and nothing happens that the call
			site doesn't show. It takes in two things that stand beside that in TanStack: logic without
			markup, and state with one owner.
		</p>
		<div class="max-w-2xl py-2"><PartsNotProps /></div>
	</SkillSection>

	<SkillSection title="What exists already">
		<p>My own rule asks for a reason before I build what others have built. This is what I found:</p>
		<ul>
			<li>
				<a href="https://www.components.build">components.build</a>, by Hayden Bleasel and shadcn: a
				specification for building components, with a skill of its own. It is the long form of this
				skill's first half, in React.
			</li>
			<li>
				<a href="https://skills.sh/vercel-labs/agent-skills/vercel-composition-patterns">vercel-composition-patterns</a>:
				eight rules for React, the first of them against boolean props that switch behaviour.
			</li>
			<li>
				<a href="https://skills.sh/shadcn-ui/ui/shadcn">shadcn</a> and
				<a href="https://skills.sh/huntabyte/shadcn-svelte/shadcn-svelte">shadcn-svelte</a>, and the skills
				TanStack Table and Router ship inside their npm packages: how to use those libraries.
			</li>
			<li>
				<a href="https://skills.sh/mattpocock/skills/codebase-design">codebase-design</a> by Matt Pocock, on
				deep modules in general, and
				<a href="https://skills.sh/toss/react-simplikit/library-api-design">library-api-design</a> by Toss,
				on the public API of a React library.
			</li>
		</ul>
		<p>
			Why this one anyway: none of them puts the two models side by side, with one decision about which
			applies. For the second half, logic that is written out, I found no skill that takes it as a
			model to build by. None has Svelte 5 beside React. And this one sends an agent to the others
			first.
		</p>
	</SkillSection>

	<SkillSection title="The rules behind it">
		<SkillRules />
	</SkillSection>

	<SkillSection title="How to tell it works">
		<ul>
			<li>Before any code it says what exists already, and whether the thing is seen, logic or both.</li>
			<li>It writes the call site first, as it will stand in the doc.</li>
			<li>A badge beside the title, or a second action, goes in without a change to the component.</li>
			<li>Every piece of state can be read from outside, and has one owner.</li>
			<li>A wrong column or a wrong kind fails to compile where it is written.</li>
			<li>The logic's tests run without rendering anything.</li>
		</ul>
	</SkillSection>

	<SkillSection title="The skill">
		<SkillText />
	</SkillSection>
</Skill>
