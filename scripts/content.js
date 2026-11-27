// Reads the two sources of the site: MANIFEST.md (the rules) and skills/<name>/ (what an agent
// installs). vite.config.ts hands both to the pages as virtual modules; sync.js uses the same
// functions, so the site, the check and the generated copy never read the files differently.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { Marked } from 'marked';

/**
 * @import { Tokens } from 'marked'
 * @import { Manifest, Part, Rule, SkillFile } from '../src/lib/site/types.ts'
 */

export const root = fileURLToPath(new URL('..', import.meta.url));
export const manifestPath = join(root, 'MANIFEST.md');
export const skillsDir = join(root, 'skills');

/** @param {string} text */
const slug = (text) =>
	text
		.toLowerCase()
		.replace(/[’']/g, '')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-|-$/g, '');

/**
 * Markdown without its marks, for matching a rule by a phrase of it.
 * @param {string} markdown
 */
const plain = (markdown) =>
	markdown
		.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
		.replace(/[*_`]/g, '')
		.replace(/\s+/g, ' ')
		.trim();

/**
 * A renderer for one document. A link to a file beside the document (`rules.md`,
 * `references/stages.md`) is not a page of the site, so it shows as its text and never as a dead
 * link. `headingOffset` moves a document's headings under the page's own.
 */
function renderer({ headingOffset = 0 } = {}) {
	const marked = new Marked({ gfm: true, async: false });
	marked.use({
		renderer: {
			link({ href, tokens }) {
				const text = this.parser.parseInline(tokens);
				return /^(https?:|mailto:)/.test(href) ? `<a href="${href}">${text}</a>` : text;
			},
			heading({ tokens, depth }) {
				const level = Math.min(depth + headingOffset, 6);
				return `<h${level}>${this.parser.parseInline(tokens)}</h${level}>\n`;
			}
		}
	});
	return {
		/** @param {string} source */
		lexer: (source) => marked.lexer(source),
		/** @param {Parameters<typeof marked.parser>[0]} tokens */
		blocks: (tokens) => marked.parser(tokens),
		/** @param {string} source */
		inline: (source) => /** @type {string} */ (marked.parseInline(source, { async: false })),
		/** @param {string} source */
		document: (source) => /** @type {string} */ (marked.parse(source, { async: false }))
	};
}

const KIND = /^\*\*(Do|Don['’]t)\*\*\s+/;

/**
 * MANIFEST.md as the front page reads it: the title, the byline, the intro, then one part per
 * `##`. A part is a run of blocks in the file's order: text, a `###` heading, or a list, and every
 * list item is a rule with an id of its own, so a skill and a figure can point at it.
 * @returns {Manifest}
 */
export function readManifest() {
	const marked = renderer();

	let title = '';
	let byline = '';
	let intro = '';
	/** @type {Part[]} */
	const parts = [];
	/** @type {Rule[]} */
	const rules = [];
	const ids = new Set();
	/** @type {Part | undefined} */
	let part;
	/** @type {string | undefined} */
	let group;

	/**
	 * @param {Tokens.ListItem} item
	 * @param {Part} under
	 * @returns {Rule}
	 */
	const rule = (item, under) => {
		const kind = KIND.exec(item.text);
		const text = item.text.replace(KIND, '');
		const words = slug(plain(text)).split('-').slice(0, 4).join('-');
		let id = words;
		for (let n = 2; ids.has(id); n++) id = `${words}-${n}`;
		ids.add(id);
		/** @type {Rule} */
		const made = {
			id,
			kind: !kind ? 'point' : kind[1] === 'Do' ? 'do' : 'dont',
			html: marked.inline(text),
			text: plain(text),
			part: under.title,
			group
		};
		rules.push(made);
		return made;
	};

	for (const token of marked.lexer(readFileSync(manifestPath, 'utf8'))) {
		if (token.type === 'space' || token.type === 'hr') continue;
		if (token.type === 'heading' && token.depth === 1) {
			title = token.text;
		} else if (token.type === 'heading' && token.depth === 2) {
			part = { id: slug(token.text), title: token.text, blocks: [] };
			group = undefined;
			parts.push(part);
		} else if (!part) {
			// above the first part: the byline (a paragraph that is one emphasis), then the intro
			const only = token.type === 'paragraph' && token.tokens?.length === 1 ? token.tokens[0] : undefined;
			if (only?.type === 'em' && !byline) byline = marked.inline(only.text);
			else intro += marked.blocks([token]);
		} else if (token.type === 'heading') {
			group = token.text;
			part.blocks.push({ type: 'heading', id: `${part.id}-${slug(token.text)}`, title: token.text });
		} else if (token.type === 'list') {
			const under = part;
			const items = /** @type {Tokens.List} */ (token).items;
			part.blocks.push({ type: 'rules', rules: items.map((item) => rule(item, under)) });
		} else {
			const html = marked.blocks([token]);
			const last = part.blocks.at(-1);
			if (last?.type === 'html') last.html += html;
			else part.blocks.push({ type: 'html', html });
		}
	}

	if (!title || !parts.length) throw new Error('MANIFEST.md: expected a # title and at least one ## part');
	return { title, byline, intro, parts, rules };
}

/**
 * Every file of a skill, as paths from its folder, SKILL.md first.
 * @param {string} dir
 * @param {string} [under]
 * @returns {string[]}
 */
function filesOf(dir, under = '') {
	/** @type {string[]} */
	const found = [];
	for (const name of readdirSync(join(dir, under)).sort()) {
		const path = under ? `${under}/${name}` : name;
		if (statSync(join(dir, path)).isDirectory()) found.push(...filesOf(dir, path));
		else found.push(path);
	}
	return found.sort((a, b) => (a === 'SKILL.md' ? -1 : b === 'SKILL.md' ? 1 : 0));
}

/**
 * Every skill in skills/, checked against the Agent Skills specification (agentskills.io): the
 * name is the folder's, lower case with hyphens; the description is there and at most 1024
 * characters; the frontmatter is YAML a strict parser reads (a description with ": " in it has to
 * be quoted). A skill that fails stops the build, so nothing is published that an agent can't load.
 * @returns {SkillFile[]}
 */
export function readSkills() {
	return readdirSync(skillsDir)
		.filter((name) => existsSync(join(skillsDir, name, 'SKILL.md')))
		.sort()
		.map((name) => {
			const where = `skills/${name}/SKILL.md`;
			const source = readFileSync(join(skillsDir, name, 'SKILL.md'), 'utf8');
			let parsed;
			try {
				parsed = matter(source);
			} catch (error) {
				const why = error instanceof Error ? error.message : String(error);
				throw new Error(`${where}: the frontmatter is not valid YAML (${why})`);
			}
			const { data, content } = parsed;
			if (data.name !== name) throw new Error(`${where}: name is "${data.name}", the folder is "${name}"`);
			if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || name.length > 64)
				throw new Error(`${where}: a name is 1 to 64 lower-case letters, digits and single hyphens`);
			if (typeof data.description !== 'string' || !data.description.trim())
				throw new Error(`${where}: the description is missing`);
			if (data.description.length > 1024)
				throw new Error(`${where}: the description has ${data.description.length} characters, the limit is 1024`);
			const files = filesOf(join(skillsDir, name));
			return {
				name,
				description: data.description.trim(),
				license: typeof data.license === 'string' ? data.license : null,
				source,
				// the text under the frontmatter; its # title becomes an h3, under the page's "The skill"
				html: renderer({ headingOffset: 2 }).document(content),
				files,
				// what the skill reads on demand: every other Markdown file, a level further down
				references: files
					.filter((path) => path !== 'SKILL.md' && path.endsWith('.md'))
					.map((path) => ({
						path,
						html: renderer({ headingOffset: 3 }).document(readFileSync(join(skillsDir, name, path), 'utf8'))
					})),
				// the base code it ships, as text; the site also serves each file under /demos
				assets: files
					.filter((path) => CODE.test(path))
					.map((path) => ({ path, code: readFileSync(join(skillsDir, name, path), 'utf8') }))
			};
		});
}

const CODE = /\.(css|html|js|ts|svelte|json|sh|py)$/;

/**
 * Files a skill carries as a copy, because the CLI installs each skill's folder on its own and a
 * skill has to work where it lands. One source each; `pnpm sync` writes the copies and the build
 * stops when one is behind. Paths are from the repository's root.
 */
export const copies = [
	{
		// the manifest, for the skill that applies it
		from: 'MANIFEST.md',
		to: 'skills/less-but-better/references/manifest.md',
		note: '<!-- Generated from MANIFEST.md at the root of github.com/simon-lund/skills by `pnpm sync`. Edit the source, never this copy. -->\n\n'
	},
	{
		// the frame, for the skill whose examples stand in it
		from: 'skills/app-shell/assets/app-shell.css',
		to: 'skills/app-navigation/assets/app-shell.css',
		note: '/* Generated from the skill app-shell (assets/app-shell.css) by `pnpm sync`. Edit the source, never this copy. */\n\n'
	},
	{
		from: 'skills/app-shell/assets/app-shell.css',
		to: 'skills/lists-and-tables/assets/app-shell.css',
		note: '/* Generated from the skill app-shell (assets/app-shell.css) by `pnpm sync`. Edit the source, never this copy. */\n\n'
	},
	{
		// Back, for the pages a row leads to
		from: 'skills/app-navigation/assets/app-navigation.css',
		to: 'skills/lists-and-tables/assets/app-navigation.css',
		note: '/* Generated from the skill app-navigation (assets/app-navigation.css) by `pnpm sync`. Edit the source, never this copy. */\n\n'
	}
];

/** @param {(typeof copies)[number]} copy what its `to` has to hold */
export const copyContent = (copy) => copy.note + readFileSync(join(root, copy.from), 'utf8');

/** @param {(typeof copies)[number]} copy */
export const copyInSync = (copy) =>
	existsSync(join(root, copy.to)) && readFileSync(join(root, copy.to), 'utf8') === copyContent(copy);

/** The copies that are behind their source. */
export const staleCopies = () => copies.filter((copy) => !copyInSync(copy));
