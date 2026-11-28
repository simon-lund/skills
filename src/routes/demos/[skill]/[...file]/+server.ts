import { error } from '@sveltejs/kit';
import files from 'virtual:demos';
import type { EntryGenerator, RequestHandler } from './$types';

// Every file in a skill's assets, served as it is on disk, so an example is a real page: its
// stylesheet loads from beside it and its links lead to its other pages. Written out at build
// time like the rest of the site. All of the skills' base code is read here, on the server; a
// page gets only its own skill's (`virtual:skills/<name>`).
export const prerender = true;

const TYPES: Record<string, string> = {
	html: 'text/html; charset=utf-8',
	css: 'text/css; charset=utf-8',
	js: 'text/javascript; charset=utf-8',
	json: 'application/json'
};

export const entries: EntryGenerator = () => files.map(({ skill, file }) => ({ skill, file }));

export const GET: RequestHandler = ({ params }) => {
	const asset = files.find((f) => f.skill === params.skill && f.file === params.file);
	if (!asset) error(404, 'No such file in this skill');
	const type = TYPES[asset.file.split('.').pop() ?? ''] ?? 'text/plain; charset=utf-8';
	return new Response(asset.code, { headers: { 'content-type': type } });
};
