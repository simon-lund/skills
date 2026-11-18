// The two sources of the site, read at build time (vite.config.ts, scripts/content.js). This file
// has no import or export of its own, so these are declarations and not augmentations.
declare module 'virtual:manifest' {
	const manifest: import('./lib/site/types.js').Manifest;
	export default manifest;
}

declare module 'virtual:skills' {
	const skills: import('./lib/site/types.js').SkillFile[];
	export default skills;
}
