// `pnpm sync` writes the manifest into the skill that applies it, so the installed skill is
// self-contained. `--check` (part of `pnpm build` and `pnpm check`) only tells whether the copy is
// current, and reads every skill once so a broken frontmatter fails here too.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, relative } from 'node:path';
import { manifestCopy, manifestCopyInSync, manifestCopyPath, readManifest, readSkills, root } from './content.js';

const check = process.argv.includes('--check');
const copy = relative(root, manifestCopyPath);

readManifest();
const skills = readSkills();

if (manifestCopyInSync()) {
	console.log(`${copy} is current (${skills.length} skills read).`);
} else if (check) {
	console.error(`${copy} is behind MANIFEST.md. Run \`pnpm sync\`.`);
	process.exit(1);
} else {
	mkdirSync(dirname(manifestCopyPath), { recursive: true });
	writeFileSync(manifestCopyPath, manifestCopy());
	console.log(`Wrote ${copy} from MANIFEST.md.`);
}
