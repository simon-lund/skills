import { error } from '@sveltejs/kit';
import skills from 'virtual:skills';
import type { EntryGenerator, RequestHandler } from './$types';

// Every file in a skill's assets, served as it is on disk, so an example is a real page: its
// stylesheet loads from beside it and its links lead to its other pages. Written out at build
// time like the rest of the site.
export const prerender = true;

const TYPES: Record<string, string> = {
	html: 'text/html; charset=utf-8',
	css: 'text/css; charset=utf-8',
	js: 'text/javascript; charset=utf-8',
	json: 'application/json'
};

export const entries: EntryGenerator = () =>
	skills.flatMap((skill) => skill.assets.map((asset) => ({ skill: skill.name, file: asset.path })));

export const GET: RequestHandler = ({ params }) => {
	const asset = skills.find((skill) => skill.name === params.skill)?.assets.find((a) => a.path === params.file);
	if (!asset) error(404, 'No such file in this skill');
	const type = TYPES[asset.path.split('.').pop() ?? ''] ?? 'text/plain; charset=utf-8';
	return new Response(asset.code, { headers: { 'content-type': type } });
};
