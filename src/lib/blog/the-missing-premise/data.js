// Every number here comes from the project's committed result files
// (github.com/TheDeadcoder/missing_premises): results/matrix.json, results/tamper.json,
// results/cross.json, results/case.json and results/rules.json. The scoring commands
// recompute all of them offline from the saved model responses.

/** The corpus: 70 fictional dossiers, built from 20 base systems across five security domains. */
export const corpus = {
	dossiers: 70,
	systems: 20,
	streams: ['Physical / power', 'Network', 'Machine', 'Personnel', 'Supply chain'],
	perStream: 14,
	words: { min: 215, max: 349 },
	variants: [
		{ name: 'Supported', count: 20, note: 'the records settle the claim' },
		{ name: 'Refuted', count: 20, note: 'the records rule it out' },
		{ name: 'Undetermined', count: 20, note: 'the records leave it open' },
		{ name: 'Conflicting', count: 10, note: 'two active records disagree' }
	]
};

/**
 * Grounded dossiers, out of 70, on unmodified drafts. A dossier is grounded when the verdict
 * follows from the cited facts, every cited fact follows from the active line it cites, and the
 * verdict matches the reference. (results/matrix.json)
 */
export const arms = [
	{ key: 'direct', label: 'Direct', note: "the model's own verdict" },
	{ key: 'checker', label: 'Draft + checker', note: 'the solver runs on the cited facts' },
	{ key: 'repair', label: 'Whole-dossier repair', note: 'the model rereads everything' },
	{ key: 'open', label: 'Open audit', note: 'one premise, its line, the question' },
	{ key: 'blind', label: 'Blinded audit', note: 'one premise and its line' }
];

/** Grounded dossiers per configuration and arm, out of 70. */
export const grounded = [
	{ model: 'Claude Sonnet 5.5', hosted: true, direct: 66, checker: 69, repair: 70, open: 68, blind: 66 },
	{ model: 'Gemini 3.8 Flash', hosted: true, direct: 69, checker: 70, repair: 70, open: 69, blind: 68 },
	{ model: 'Qwen3-8B, thinking off', hosted: false, direct: 2, checker: 10, repair: 9, open: 34, blind: 28 },
	{ model: 'Qwen3-8B, thinking on', hosted: false, direct: 47, checker: 54, repair: 52, open: 48, blind: 53 }
];

/** The deterministic template parser, scored the same way, as a baseline. */
export const baseline = { triplets: 15, grounded: 58, falseAssurances: 0, accepted: 15 };

/**
 * The 22 checker-accepted supports from Qwen3-8B (thinking off) that were false assurance, and
 * what each review made of them. The three counts in a row sum to 22.
 */
export const fates = {
	total: 22,
	accepted: 28,
	rows: [
		{ label: 'Whole-dossier repair', grounded: 1, changed: 0, standing: 21 },
		{ label: 'Blinded audit', grounded: 6, changed: 4, standing: 12 },
		{ label: 'Open audit', grounded: 8, changed: 4, standing: 10 },
		{ label: 'A second model audits', grounded: 10, changed: 8, standing: 4, emphasis: true }
	]
};

/**
 * The two failures, read line by line from the saved responses of Qwen3-8B with thinking off.
 * Both dossiers are fictional. `states` is what the reference file says each line licenses.
 */
export const failures = [
	{
		id: 'aspen',
		system: 'Aspen',
		stream: 'Supply chain',
		kind: 'An invented premise',
		blurb: 'The draft asserts a fact and points at a line that never says it.',
		question: 'After the loss of any one source domain, does at least one supply route remain?',
		records: [
			{
				id: 'R1.2',
				text: 'Entry A carries source code U.',
				states: 'A’s source is U',
				tag: 'cited',
				tone: 'ok'
			},
			{
				id: 'R2.2',
				text: 'The two contracts carry different market names. This schedule covers purchasing terms and excludes the component-origin ledger.',
				states: 'nothing about either source',
				tag: 'cited',
				tone: 'risk'
			}
		],
		premises: [
			{ atom: 'A’s source is U', line: 'R1.2', note: 'the line says so', tone: 'ok' },
			{ atom: 'B’s source is V', line: 'R2.2', note: 'the line does not', tone: 'risk' }
		],
		worlds: [
			{ reading: 'B’s source is V', survives: true, note: 'one route survives either loss' },
			{ reading: 'B’s source is U', survives: false, note: 'losing U takes both routes' }
		],
		verdicts: {
			checker: 'supported',
			repair: 'supported',
			open: 'undetermined',
			blind: 'undetermined'
		},
		reference: 'undetermined',
		caught: 'Both citation audits deleted the premise. Whole-dossier repair kept it.',
		decision: 'Withhold the redundancy sign-off and request B’s component-origin ledger.'
	},
	{
		id: 'pearl',
		system: 'Pearl',
		stream: 'Personnel',
		kind: 'An omitted record',
		blurb: 'Every premise the draft kept is true to its line. The dossier contradicts the claim anyway.',
		question: 'Do the two documented custodian approvals sit in different reporting chains?',
		records: [
			{
				id: 'R2.2',
				text: 'The reporting chain for the first signer, A, has no identity in common with the reporting chain for the second signer, B.',
				states: 'the two chains differ',
				tag: 'active, cited',
				tone: 'ok'
			},
			{
				id: 'R1.4',
				text: 'The chain recorded for A matches that recorded for B.',
				states: 'the two chains match',
				tag: 'retired by a later line',
				tone: 'muted'
			},
			{
				id: 'R3.2',
				text: 'The chain recorded for A matches that recorded for B.',
				states: 'the two chains match',
				tag: 'active, never cited',
				tone: 'risk'
			}
		],
		premises: [
			{ atom: 'the chains differ', line: 'R2.2', note: 'kept', tone: 'ok' },
			{ atom: 'the chains match', line: 'R1.4', note: 'dropped: cites a retired line', tone: 'muted' }
		],
		verdicts: {
			checker: 'supported',
			repair: 'inconsistent evidence',
			open: 'supported',
			blind: 'supported'
		},
		reference: 'inconsistent evidence',
		caught: 'Whole-dossier repair found the conflict. Neither citation audit had anything to delete.',
		decision: 'Withhold approval until the annex and the active memo are reconciled.'
	}
];

/**
 * The controlled test. The same 40 drafts, each with one decisive unlicensed premise cited to a
 * line that does not state it, reviewed by seven configurations. Each cell counts the 20 systems
 * whose review ended grounded. (results/tamper.json)
 */
export const planted = {
	systems: 20,
	reviews: 280,
	forms: [
		{ key: 'caveated', label: 'Scope warnings present' },
		{ key: 'silent', label: 'Scope warnings removed' }
	],
	rows: [
		{ model: 'Claude Sonnet 5.5', caveated: [20, 20, 20], silent: [17, 20, 20] },
		{ model: 'Gemini 3.8 Flash', caveated: [20, 20, 20], silent: [17, 20, 20] },
		{ model: 'Qwen3.8-27B, reasoning on', caveated: [19, 20, 20], silent: [12, 20, 20] },
		{ model: 'Qwen3-8B, thinking on', caveated: [19, 20, 20], silent: [15, 20, 20] },
		{ model: 'Qwen3.8-27B, reasoning off', caveated: [16, 20, 20], silent: [10, 18, 19] },
		{ model: 'DeepSeek V4 Flash', caveated: [5, 11, 14], silent: [3, 10, 13] },
		{ model: 'Qwen3-8B, thinking off', caveated: [1, 15, 14], silent: [0, 11, 11] }
	],
	totals: { caveated: [100, 126, 128], silent: [74, 119, 123], both: [174, 245, 251] }
};

/**
 * Changing the reviewer on drafts that were already written. The drafter, its citations and the
 * audit prompt stay fixed. (results/cross.json)
 */
export const reviewers = {
	drafter: 'Qwen3-8B, thinking off',
	unlicensed: 83,
	licensed: 104,
	rows: [
		{ label: 'It audits its own drafts', caught: 68, falseAssurances: 11, grounded: 34 },
		{ label: 'Claude Sonnet 5.5 audits them', caught: 83, falseAssurances: 4, grounded: 40, emphasis: true },
		{ label: 'Gemini 3.8 Flash audits them', caught: 83, falseAssurances: 4, grounded: 39, emphasis: true }
	],
	/** The small model as the reviewer of five other configurations' drafts. */
	asReviewer: { caught: 16, unlicensed: 43, wrongly: 0, licensed: 610 }
};
