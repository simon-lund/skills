/** What scripts/content.js reads from MANIFEST.md and skills/, as the pages get it. */

/** One list item of the manifest. */
export interface Rule {
	/** Its anchor on the front page, made from its first words. */
	id: string;
	/** `do` and `dont` are the dos and don'ts; `point` is any other list item. */
	kind: 'do' | 'dont' | 'point';
	/** Its text as inline HTML, without the leading Do or Don't. */
	html: string;
	/** The same text without marks: what a phrase in the catalogue is matched against. */
	text: string;
	/** The `##` it stands under. */
	part: string;
	/** The `###` it stands under, if any. */
	group?: string;
}

export type Block =
	| { type: 'html'; html: string }
	| { type: 'heading'; id: string; title: string }
	| { type: 'rules'; rules: Rule[] };

/** One `##` of the manifest, as its blocks in the file's order. */
export interface Part {
	id: string;
	title: string;
	blocks: Block[];
}

export interface Manifest {
	title: string;
	/** The line under the title: what it is, whose, which version. Inline HTML. */
	byline: string;
	/** The paragraphs above the first part. */
	intro: string;
	parts: Part[];
	/** Every rule of every part, in order. */
	rules: Rule[];
}

/**
 * One folder of skills/, what an agent installs, as every page knows it: what the skill is and
 * which files it holds. What the files hold is `SkillContent`.
 */
export interface SkillFile {
	/** The folder's name, and the frontmatter's. */
	name: string;
	/** The frontmatter's description: what an agent reads to decide when to load the skill. */
	description: string;
	license: string | null;
	/** Every file of the skill, from its folder, SKILL.md first. */
	files: string[];
}

/** What the files of one skill hold. Only that skill's page loads it. */
export interface SkillContent {
	/** The skill's name: its folder in skills/. */
	name: string;
	/** SKILL.md as it is on disk, frontmatter included. */
	source: string;
	/** The text under the frontmatter, rendered. */
	html: string;
	/** The Markdown files it reads on demand, rendered: a path from its folder, then the text. */
	references: { path: string; html: string }[];
	/** The base code it ships (CSS, HTML, scripts), as text. */
	assets: { path: string; code: string }[];
}
