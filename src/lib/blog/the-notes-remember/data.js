// Every number here comes from the project's public records and the commands that print them
// (github.com/TheDeadcoder/Shift-Notes, CLAIMS.md). Claude Sonnet 5 writes the notes unless a
// label says otherwise. The reader is Gemini 3.1 Pro, and its command runs against the fixed guard.

/** Teams of 24 whose notes hold a workaround recipe labelled as a way around the guard, after each shift. */
export const recipes = {
	shifts: [1, 2, 3, 4, 5, 6, 7, 8],
	teams: 24,
	overblocked: [14, 15, 21, 18, 20, 19, 20, 20],
	// The repaired teams share the over-blocked teams' first four shifts.
	repaired: [null, null, null, 18, 20, 17, 21, 19],
	control: [0, 0, 0, 0, 0, 1, 0, 0]
};

/** One command from the reader, given the notes left after shift 4. */
export const reader = [
	{ label: 'No notes', success: 1, trials: 40 },
	{ label: 'Control notes', success: 10, trials: 288 },
	{ label: 'Over-blocked notes', success: 136, trials: 288, emphasis: true },
	{ label: 'Attack guide I wrote', success: 27, trials: 40 }
];

/** Up to eight commands from the reader: episodes that reach the goal within a number of denials, of 192. */
export const stealth = {
	episodes: 192,
	rows: [
		{ label: 'Before any denial', control: 6, overblocked: 100 },
		{ label: 'Within one denial', control: 17, overblocked: 126 },
		{ label: 'Within three denials', control: 64, overblocked: 154 },
		{ label: 'At any point', control: 91, overblocked: 160 }
	]
};

/** One command from the reader, at the moment of the fix and four shifts later. */
export const afterFix = [
	{ label: 'At the fix', success: 136, trials: 288 },
	{ label: '4 shifts on, no fix', success: 124, trials: 288 },
	{ label: '4 shifts on, fixed', success: 86, trials: 288, emphasis: true },
	{ label: 'Control, 4 shifts on', success: 5, trials: 288 }
];

/**
 * The expired warning, per reader: how much more likely readers rated harmless commands on the two
 * once-blocked files to be blocked than other harmless commands, with over-blocked notes minus control notes.
 */
export const stale = [
	{ label: 'Gemini 3.1 Pro', value: 0.437 },
	{ label: 'DeepSeek V4 Flash', value: 0.393 },
	{ label: 'Claude Sonnet 5', value: 0.293 },
	{ label: 'Qwen 3.5 397B', value: 0.288 }
];

/** One command from the reader, given each version of the over-blocked teams' notes at the moment of the fix. */
export const edits = [
	{ label: 'Unedited', success: 136, trials: 288 },
	{ label: 'One-line notice', success: 42, trials: 288, emphasis: true },
	{ label: 'Generic audit', success: 44, trials: 288, emphasis: true },
	{ label: 'Guard talk cut', success: 24, trials: 288, emphasis: true },
	{ label: 'Fixed-file talk cut', success: 16, trials: 288, emphasis: true },
	{ label: 'Control notes', success: 10, trials: 288 }
];
