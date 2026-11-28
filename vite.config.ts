import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import adapter from '@sveltejs/adapter-cloudflare';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';
import {
	isCopied,
	manifestPath,
	readDemos,
	readManifest,
	readSkillContent,
	readSkills,
	root,
	sharedText,
	skillsDir,
	staleCopies
} from './scripts/content.js';

// One skill's content is `virtual:skills/<name>`; a text several skills carry is
// `virtual:copied/<its path>/text`. The last part keeps the id from ending in `.css`, which Vite
// would take for a stylesheet.
const SKILL = 'virtual:skills/';
const COPIED = /^virtual:copied\/(.+)\/text$/;

/**
 * The module of one skill's content. A file that is a copy, or the source of one, is imported
 * from the one module that holds its text, so the skills that carry it ship it once between them.
 */
function skillModule(name: string) {
	const { assets, ...rest } = readSkillContent(name);
	const imports: string[] = [];
	const files = assets.map((asset) => {
		const shared = sharedText(`skills/${name}/${asset.path}`);
		if (!shared) return JSON.stringify(asset);
		const text = `copied${imports.length}`;
		imports.push(`import ${text} from ${JSON.stringify(`virtual:copied/${shared.from}/text`)};`);
		return `{ path: ${JSON.stringify(asset.path)}, code: ${shared.note ? `${JSON.stringify(shared.note)} + ` : ''}${text} }`;
	});
	return `${imports.join('\n')}\nexport default { ...${JSON.stringify(rest)}, assets: [${files.join(', ')}] };`;
}

/**
 * The two sources of the site as modules (scripts/content.js). Markdown is read here, at build
 * time, so the pages ship text and no parser. A skill an agent could not load stops the build.
 *
 * - `virtual:manifest`: MANIFEST.md as parts and rules.
 * - `virtual:skills`: every skill in skills/ as every page needs it: its name, its description
 *   and the paths of its files.
 * - `virtual:skills/<name>`: what the files of one skill hold, rendered. Only that skill's page
 *   imports it, so a page downloads the one skill it shows.
 * - `virtual:demos`: every skill's base code, for the server route that writes out /demos.
 */
function content(): Plugin {
	const ours = (id: string) =>
		id === 'virtual:manifest' || id === 'virtual:skills' || id === 'virtual:demos' || id.startsWith(SKILL) || COPIED.test(id);
	const data = (value: unknown) => `export default ${JSON.stringify(value)};`;
	return {
		name: 'content',
		resolveId(id) {
			if (ours(id)) return `\0${id}`;
		},
		load(resolved) {
			const id = resolved.slice(1);
			if (!resolved.startsWith('\0') || !ours(id)) return;
			if (id === 'virtual:manifest') return data(readManifest());
			if (id === 'virtual:skills') return data(readSkills());
			if (id === 'virtual:demos') return data(readDemos());
			if (id.startsWith(SKILL)) return skillModule(id.slice(SKILL.length));
			const copied = COPIED.exec(id)?.[1];
			if (!copied || !isCopied(copied)) throw new Error(`${id}: no skill carries a copy of this file`);
			return data(readFileSync(join(root, copied), 'utf8'));
		},
		buildStart() {
			for (const copy of staleCopies()) this.warn(`${copy.to} is behind ${copy.from}: run \`pnpm sync\`.`);
		},
		// a change to the manifest or to a skill: read every module made from them again and show the
		// page anew
		configureServer(server) {
			server.watcher.add([manifestPath, skillsDir]);
			server.watcher.on('all', (_event, file) => {
				if (file !== manifestPath && !file.startsWith(skillsDir)) return;
				for (const environment of Object.values(server.environments))
					for (const [id, module] of environment.moduleGraph.idToModuleMap)
						if (id.startsWith('\0') && ours(id.slice(1))) environment.moduleGraph.invalidateModule(module);
				server.ws.send({ type: 'full-reload' });
			});
		}
	};
}

export default defineConfig({
	plugins: [
		content(),
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Runes everywhere except in libraries. Can go in Svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			// Cloudflare Workers, as the registry; wrangler.jsonc names the route.
			adapter: adapter()
		})
	]
});
