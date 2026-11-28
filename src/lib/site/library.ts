import manifest from 'virtual:manifest';
import files from 'virtual:skills';
import { catalogue, type Entry } from './catalogue.js';
import type { Rule, SkillFile } from './types.js';

export { manifest };

/**
 * A skill as every page knows it: the folder an agent installs, and what the catalogue says of it.
 * What its files hold is not here: its own page imports that (`virtual:skills/<name>`).
 */
export interface Skill extends SkillFile, Omit<Entry, 'rules'> {
	/** The manifest's rules it applies. `all`: it reads the manifest whole. */
	rules: 'all' | Rule[];
}

/**
 * The one rule a phrase names. Anything but exactly one match is an error, here at build time:
 * a rule that was reworded or removed must not leave a skill pointing at nothing.
 */
export function rule(phrase: string): Rule {
	const found = manifest.rules.filter((r) => r.text.toLowerCase().includes(phrase.toLowerCase()));
	if (found.length !== 1)
		throw new Error(`"${phrase}" matches ${found.length} rules of MANIFEST.md; a phrase has to match exactly one`);
	return found[0];
}

// Folders, catalogue and pages have to be the same set: a skill without a page can't be read
// about, and a page without a skill can't be installed.
const pages = Object.keys(import.meta.glob('/src/routes/skills/*/+page.svelte')).map((path) => path.split('/').at(-2));

for (const file of files)
	if (!catalogue.some((entry) => entry.name === file.name))
		throw new Error(`skills/${file.name} has no entry in src/lib/site/catalogue.ts`);

export const skills: Skill[] = catalogue.map((entry) => {
	const file = files.find((f) => f.name === entry.name);
	if (!file) throw new Error(`catalogue.ts lists "${entry.name}", and skills/${entry.name}/SKILL.md is missing`);
	if (!pages.includes(entry.name)) throw new Error(`"${entry.name}" has no page: src/routes/skills/${entry.name}/+page.svelte`);
	for (const demo of entry.demos ?? []) {
		if (!file.files.includes(demo.file))
			throw new Error(`catalogue.ts: "${entry.name}" runs ${demo.file}, and skills/${entry.name}/${demo.file} is missing`);
		if (!demo.file.endsWith('.html'))
			throw new Error(`catalogue.ts: "${entry.name}" runs ${demo.file}, and a frame shows only an HTML file`);
	}
	return { ...file, ...entry, rules: entry.rules === 'all' ? 'all' : entry.rules.map(rule) };
});

export function skill(name: string): Skill {
	const found = skills.find((s) => s.name === name);
	if (!found) throw new Error(`No skill "${name}" in the catalogue`);
	return found;
}

/** The skills that name this rule. A skill that applies every rule is not listed on each one. */
export const appliedBy = (r: Rule): Skill[] =>
	skills.filter((s) => s.rules !== 'all' && s.rules.some((applied) => applied.id === r.id));
