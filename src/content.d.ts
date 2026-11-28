// The two sources of the site, read at build time (vite.config.ts, scripts/content.js). This file
// has no import or export of its own, so these are declarations and not augmentations.
declare module 'virtual:manifest' {
	const manifest: import('./lib/site/types.js').Manifest;
	export default manifest;
}

// Every skill, as every page needs it: what it is and which files it holds.
declare module 'virtual:skills' {
	const skills: import('./lib/site/types.js').SkillFile[];
	export default skills;
}

// What the files of one skill hold, e.g. `virtual:skills/app-shell`. Only that skill's page
// imports it, so a page downloads the one skill it shows.
declare module 'virtual:skills/*' {
	const content: import('./lib/site/types.js').SkillContent;
	export default content;
}

// Every skill's base code as it is on disk, one entry per file. For the server route under
// /demos; a page never imports it.
declare module 'virtual:demos' {
	const files: { skill: string; file: string; code: string }[];
	export default files;
}
