/** The repository the skills install from, as the skills CLI takes it: owner/name on GitHub. */
export const REPOSITORY = 'simon-lund/skills';

/** The library's contents: one entry per folder in skills/, each with a page under /skills. */
export interface Entry {
	/** The skill's name: its folder, its path under /skills, what `--skill` takes. */
	name: string;
	/** One line: what it does, in the words of its page. */
	tagline: string;
	/**
	 * The rules of the manifest it applies: `all`, or one phrase per rule. A phrase is a few words
	 * of the rule's own text and has to match exactly one rule, so a reworded rule fails the build
	 * here instead of leaving a link that points at nothing.
	 */
	rules: 'all' | string[];
	/**
	 * The examples its page runs: HTML files among the skill's assets, each with the name of its
	 * tab. The page shows each in a phone-wide and a desktop-wide window.
	 */
	demos?: { file: string; label: string }[];
}

export const catalogue: Entry[] = [
	{
		name: 'app-shell',
		tagline: 'The frame of an app: places, bar and content, and which of them scrolls.',
		demos: [
			{ file: 'assets/page.html', label: 'Page' },
			{ file: 'assets/workspace.html', label: 'Workspace' }
		],
		rules: [
			'Tablet portrait goes with regular',
			"use the platform's patterns before inventing one",
			"Measure, don't eyeball",
			'Every fix becomes a rule or a token',
			'Check light and dark'
		]
	},
	{
		name: 'app-navigation',
		tagline: 'The way between screens: an address for each, Back, and a list beside its detail.',
		demos: [
			{ file: 'assets/index.html', label: 'List and detail' },
			{ file: 'assets/settings.html', label: 'Pushed page' }
		],
		rules: [
			'give every layer a visible way out',
			'put a control next to Back',
			'add a screen per idea',
			'Tablet portrait goes with regular',
			"use the platform's patterns before inventing one"
		]
	},
	{
		name: 'lists-and-tables',
		tagline: 'A set of things: its rows, a table that fits a phone, sorting, choosing, pages and its states.',
		demos: [
			{ file: 'assets/index.html', label: 'List' },
			{ file: 'assets/invoices.html', label: 'Table' },
			{ file: 'assets/revenue.html', label: 'Wide table' },
			{ file: 'assets/loading.html', label: 'Loading' },
			{ file: 'assets/error.html', label: 'Failed' }
		],
		rules: [
			'design every state',
			'keep local errors local',
			'space a list so it groups',
			'act, then offer Undo',
			'strike through a done task',
			'give every layer a visible way out',
			"Measure, don't eyeball"
		]
	},
	{
		name: 'api-shape',
		tagline: 'The shape of what others build on: parts that are composed, logic that is written out.',
		rules: [
			'build on primitives that exist',
			"turn something down because it wasn't made here",
			'change what current callers rely on',
			'keep one vocabulary for acts',
			'make every API error carry a stable code',
			'start small and grow what works'
		]
	},
	{
		name: 'less-but-better',
		tagline: 'Applies the manifest to whatever is being designed or reviewed.',
		rules: 'all'
	},
	{
		name: 'make-a-deck',
		tagline: 'A slide deck that takes the form of its topic instead of a template.',
		rules: [
			'Defaults are not an idea',
			'One job per screen',
			'Nothing fakes status or progress',
			"Measure, don't eyeball"
		]
	},
	{
		name: 'mike',
		tagline: "Marketing feedback through Mike Markkula's three questions: empathy, focus, impute.",
		rules: []
	},
	{
		name: 'screen-sense',
		tagline: 'Checks that a screen makes sense before judging how it looks.',
		rules: [
			'start from the moment',
			'One job per screen',
			'A control looks like what it does',
			'design every state',
			'keep local errors local',
			'give every layer a visible way out',
			'act, then offer Undo',
			'keep one vocabulary for acts'
		]
	}
];

/** A skill I use and did not write: credited and linked, never republished. */
export interface Credit {
	name: string;
	/** owner/name on GitHub, where it installs from. */
	source: string;
	/** What it is for, after its own description. */
	what: string;
}

export const credits: Credit[] = [
	{ name: 'emil-design-eng', source: 'emilkowalski/skills', what: 'Interface polish, component design and the details that make software feel right.' },
	{ name: 'animate', source: 'emilkowalski/skills', what: 'Motion: whether to animate at all, then tool, curve and duration.' },
	{ name: 'impeccable', source: 'pbakaus/impeccable', what: 'Designing, critiquing and polishing a frontend interface.' },
	{ name: 'writing-shape', source: 'mattpocock/skills', what: 'Shaping a file of raw notes into an article.' },
	{ name: 'blog-writing-guide', source: 'getsentry/skills', what: 'Writing and reviewing engineering blog posts.' },
	{ name: 'copywriting', source: 'coreyhaines31/marketingskills', what: 'Marketing copy for a page.' },
	{ name: 'find-skills', source: 'vercel-labs/skills', what: 'Finding a skill that already exists.' }
];
