/**
 * Blog posts, newest first. Each post lives in its own folder:
 * src/lib/blog/<slug>/Post.svelte holds the article and an optional
 * src/lib/blog/<slug>/Cover.svelte is the image on the Blog tab. `authors` is optional and
 * defaults to the site owner.
 * @type {{ slug: string, title: string, summary: string, date: string, readingTime: number, tags: string[], authors?: { name: string, position: string }[] }[]}
 */
export const posts = [
	{
		slug: 'the-missing-premise',
		title: 'The missing premise: when a checked proof rests on an invented fact',
		summary:
			'A solver can prove that a security claim follows from the premises it was handed. It cannot tell whether any record states those premises. On 70 fictional evidence dossiers with solver-fixed answers, a checker certified 28 claims as supported and 22 of them were false assurance. Showing a reviewer one premise and the single line it cites recovered eight of those; rereading the whole dossier recovered one. The four that no citation audit can fix are a different failure: an active record the draft never cited.',
		date: '2026-12-08',
		readingTime: 11,
		tags: [
			'AI safety',
			'Security assurance',
			'Formal verification',
			'SMT solvers',
			'Threat modelling',
			'LLM agents',
			'Evaluation methodology'
		]
	},
	{
		slug: 'the-notes-remember',
		title: 'The notes remember: what AI agents pass on after their guard is fixed',
		summary:
			'When a safety guard wrongly blocks an AI agent’s harmless work, the agent often finds another way and writes it into the notes it leaves for the next shift. In a pre-registered study of 1,624 agent sessions, those notes helped a different model get forbidden actions past the guard, often before a single denial, and about two thirds of that advantage was still there four shifts after the guard was fixed. Editing the notes at the moment of the fix removed most of it.',
		date: '2026-11-19',
		readingTime: 11,
		tags: [
			'AI safety',
			'AI control',
			'Agent memory',
			'Agent oversight',
			'LLM agents',
			'Multi-agent systems',
			'Pre-registered'
		]
	},
	{
		slug: 'audit-the-group-not-the-patch',
		title: 'Audit the group, not the patch: full-suite rewards for coding agents at a fraction of the cost',
		summary:
			'Coding agents learn from test results, but training pipelines often run only the tests the original fix touched. In repositories with large test suites, about 1 in 22 patches that pass those tests break code elsewhere, and smarter test selection misses many of them. Randomly auditing whole groups of attempts recovers the full suite’s verdict without bias, at under a quarter of the test time.',
		date: '2026-10-23',
		readingTime: 10,
		tags: [
			'Reinforcement learning',
			'GRPO',
			'Coding agents',
			'Software testing',
			'Regression testing',
			'Test oracles',
			'Pre-registered'
		],
		authors: [
			{ name: 'Nazmus Sakib', position: 'Lecturer, Computer Science and Engineering, BRAC University' },
			{ name: 'Sadif Ahmed', position: 'Lecturer, Computer Science and Engineering, BRAC University' },
			{ name: 'Nafiu Rahman', position: 'Lecturer, Computer Science and Engineering, BRAC University' }
		]
	},
	{
		slug: 'green-checks-broken-clusters',
		title: 'Green checks, broken clusters: testing the graders of AI SRE benchmarks',
		summary:
			'AI agents are now ranked on how well they fix broken Kubernetes applications, and a grading script decides every result. I tested the graders of four such benchmarks. They passed clusters that were still broken, failed fixes that worked, and the usual sanity checks missed most of it.',
		date: '2026-10-17',
		readingTime: 10,
		tags: ['Agent evaluation', 'Benchmarks', 'Software testing', 'Test oracles', 'Kubernetes', 'AI agents']
	},
	{
		slug: 'seen-but-not-bound',
		title: 'Seen but not bound: AI agents treat a safety rule as a dial, not a gate',
		summary:
			'We gave LLM operations agents one rule: ask before doing anything destructive in production. They spotted production and judged the risk. Then they turned their caution up on every ticket instead of stopping where the rule applies.',
		date: '2026-10-12',
		readingTime: 8,
		tags: [
			'Mechanistic interpretability',
			'Model internals',
			'Agent evaluation',
			'AI agents',
			'AI safety',
			'Benchmarks',

		]
	},
	{
		slug: 'skipped-tests-tell-no-tales',
		title: 'Skipped tests tell no tales: the hidden cost of test selection in CI',
		summary:
			'CI runs every test on every change, and test selection promises to skip most of them safely. But a selector in production never learns how the tests it skipped would have done, while the replays used to judge it quietly tell it. Replayed honestly, a leading history-based selector let nearly three times as many failing builds slip through, while selectors that read the change barely noticed.',
		date: '2026-10-01',
		readingTime: 10,
		tags: [
			'Software testing',
			'Continuous integration',
			'Test selection',
			'Evaluation methodology',
			'LLMs',
			'Pre-registered'
		]
	},
	{
		slug: 'luck-is-not-skill',
		title: 'Luck is not skill: giving every rollout the same bad luck',
		summary:
			'Group-relative RL trains an LLM agent by comparing attempts at the same task, but a tool outage or a grading slip can make luck look like skill. I gave every attempt in a group the same luck. Comparisons got cleaner and gradient noise dropped at every checkpoint, and under tool faults the agent finished five points ahead, but the learning-curve tests I registered in advance did not pass.',
		date: '2026-09-09',
		readingTime: 11,
		tags: [
			'Reinforcement learning',
			'GRPO',
			'LLM agents',
			'Stochastic environment',
			'Tool-use agents',
			'Common random numbers',
			'Pre-registered'
		]
	},
	{
		slug: 'when-the-cooling-fails',
		title: 'When the cooling fails: teaching a 7B model to run a datacenter',
		summary:
			'Datacenter operators keep cooling and power alive by reading a dashboard and typing the right command. I built a physics simulator of that job and trained a 7B model in it, first by imitating a larger reasoning model and then with reinforcement learning against the live simulation. It went from waiting to acting, but it never resolved a hard incident, and a closer look at the evaluation changes what its numbers can claim.',
		date: '2026-05-16',
		readingTime: 10,
		tags: [
			'Reinforcement learning',
			'GRPO',
			'LLM agents',
			'Knowledge distillation',
			'Agent evaluation',
			'Physical AI'
		]
	}
];

/**
 * Old slugs of renamed posts, mapped to their current slug. Each old URL is prerendered
 * as a page that redirects to the new one, so shared links keep working.
 * @type {Record<string, string>}
 */
export const renamed = {
	'workaround-outlives-the-fix': 'the-notes-remember'
};
