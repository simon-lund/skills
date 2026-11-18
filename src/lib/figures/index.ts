import type { Component } from 'svelte';
import { rule } from '#lib/site/library.js';
import type { Rule } from '#lib/site/types.js';
import ConcentricRadii from './concentric-radii.svelte';
import LocalErrors from './local-errors.svelte';
import OneStory from './one-story.svelte';

/**
 * The figures that belong to a rule of the manifest, each named by a phrase of the rule (as in the
 * catalogue: it has to match exactly one). The front page shows a figure under its rule. A figure
 * that belongs to one skill's story and to no rule (one-headline) is placed by that skill's page.
 */
const figures: { rule: string; figure: Component }[] = [
	{ rule: 'One job per screen', figure: OneStory },
	{ rule: 'keep local errors local', figure: LocalErrors },
	{ rule: "Measure, don't eyeball", figure: ConcentricRadii }
];

const byRule = new Map(figures.map(({ rule: phrase, figure }) => [rule(phrase).id, figure]));

export const figureOf = (r: Rule): Component | undefined => byRule.get(r.id);
