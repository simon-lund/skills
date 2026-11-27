// `pnpm sync` writes the files a skill carries as a copy (the manifest into less-but-better, the
// frame into the skills that stand in it), so each installed skill is self-contained. `--check` (part of
// `pnpm build` and `pnpm check`) only tells whether the copies are current, and reads every skill
// once so a broken frontmatter fails here too.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { copyContent, readManifest, readSkills, root, staleCopies } from './content.js';

const check = process.argv.includes('--check');

readManifest();
const stale = staleCopies();

if (stale.length && check) {
	for (const copy of stale) console.error(`${copy.to} is behind ${copy.from}.`);
	console.error('Run `pnpm sync`.');
	process.exit(1);
}

for (const copy of stale) {
	mkdirSync(dirname(join(root, copy.to)), { recursive: true });
	writeFileSync(join(root, copy.to), copyContent(copy));
	console.log(`Wrote ${copy.to} from ${copy.from}.`);
}

// after the copies exist: a skill may be made of one
const skills = readSkills();
if (!stale.length) console.log(`Every copy is current (${skills.length} skills read).`);
