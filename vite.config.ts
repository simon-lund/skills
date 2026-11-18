import adapter from '@sveltejs/adapter-cloudflare';
import { sveltekit } from '@sveltejs/kit/vite';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig, type Plugin } from 'vite';
import { manifestCopyInSync, manifestPath, readManifest, readSkills, skillsDir } from './scripts/content.js';

/**
 * `virtual:manifest` is MANIFEST.md as parts and rules, `virtual:skills` is every skill in
 * skills/ with its text rendered (scripts/content.js). Markdown is read here, at build time, so
 * the pages ship text and no parser. A skill an agent could not load stops the build.
 */
function content(): Plugin {
	const read: Record<string, () => unknown> = {
		'virtual:manifest': readManifest,
		'virtual:skills': readSkills
	};
	return {
		name: 'content',
		resolveId(id) {
			if (id in read) return `\0${id}`;
		},
		load(id) {
			const source = read[id.slice(1)];
			if (!id.startsWith('\0') || !source) return;
			return `export default ${JSON.stringify(source())};`;
		},
		buildStart() {
			if (!manifestCopyInSync())
				this.warn('skills/less-but-better/references/manifest.md is behind MANIFEST.md: run `pnpm sync`.');
		},
		// a change to the manifest or to a skill: read both again and show the page anew
		configureServer(server) {
			server.watcher.add([manifestPath, skillsDir]);
			server.watcher.on('all', (_event, file) => {
				if (file !== manifestPath && !file.startsWith(skillsDir)) return;
				for (const id of Object.keys(read)) {
					for (const environment of Object.values(server.environments)) {
						const module = environment.moduleGraph.getModuleById(`\0${id}`);
						if (module) environment.moduleGraph.invalidateModule(module);
					}
				}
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
