import woa from '$lib/logos/woa.png';
import uiucSrse from '$lib/logos/uiuc-SRSE-2026.png';

/**
 * Co-authors' profile pages, by the name used in `authors`. Anyone missing is shown as plain text.
 * @type {Record<string, string>}
 */
export const authorProfiles = {
	'Sakib Mohammed Sobaha': 'https://scholar.google.com/citations?user=r1N-HNUAAAAJ&hl=en',
	'Md Rizwan Parvez': 'https://scholar.google.com/citations?user=KhC8rtcAAAAJ&hl=en',
	'Anindya Iqbal': 'https://scholar.google.com/citations?user=jAuiNFgAAAAJ&hl=en'
};

/**
 * Shared by the About view and the Research tab. `status` is one of 'accepted',
 * 'published', 'preprint', 'under review' or 'ongoing'. The About view lists
 * every entry except ongoing work and links each title to its first link that has an `href`.
 * A link without `href` is shown as plain text, such as a paper that is not out yet.
 * `venueNote` is optional and follows the venue, for example an acceptance rate.
 * `authors` is in paper order; names found in `authorProfiles` are links on the Research tab.
 */
export const researchCards = [
	{
		title:
			'Tasks Are Tests, Verifiers Are Oracles: Assessing the Test Oracles of Live Kubernetes Agent Benchmarks',
		authors: ['Nazmus Sakib', 'Sakib Mohammed Sobaha'],
		status: 'accepted',
		venue: 'ICST 2027',
		venueHref: 'https://conf.researchr.org/home/icst-2027',
		venueNote: '10% acceptance rate (29 of 282 submissions)',
		description:
			'First a poster at the NeurIPS 2026 workshop “Who Verifies the Agents?”, now extended from one benchmark to four. Of the 140 tasks with a grading defect, the two usual sanity checks missed 118.',
		tags: [
			'AI for SRE',
			'Benchmark verifiers',
			'Test oracles',
			'Mutation testing',
			'AI agents',
			'Kubernetes'
		],
		links: [
			{ label: 'Paper forthcoming', icon: 'file' },
			{ label: 'Code', href: 'https://github.com/TheDeadcoder/SREMut', icon: 'github' },
			{
				label: 'Workshop paper',
				href: 'https://neurips.cc/virtual/2026/loc/sydney/173080',
				icon: 'file'
			},
			{ label: 'Blog post', href: '/blog/green-checks-broken-clusters', icon: 'book' }
		],
		badges: [
			{ kind: 'year', text: '2027' },
			{ kind: 'text', text: 'Peer-reviewed conference paper' }
		]
	},
	{
		title: 'The Notes Remember: What AI Agents Pass On After Their Guard Is Fixed',
		authors: ['Nazmus Sakib'],
		status: 'accepted',
		venue: 'AAAI 2027 workshop “LLM Agents Under Threat in Cyberspace”',
		venueHref: 'https://llm-agents-under-threat.github.io/',
		description:
			"Notes that agents left after a guard's false alarms helped a different model get forbidden actions past the guard, and about two thirds of that advantage was still there four shifts after the guard was fixed.",
		tags: [
			'AI safety',
			'AI control',
			'Agent memory',
			'Agent oversight',
			'LLM agents',
			'Multi-agent systems',
			'Pre-registered'
		],
		links: [
			{ label: 'Paper forthcoming', icon: 'file' },
			{ label: 'Code', href: 'https://github.com/TheDeadcoder/Shift-Notes', icon: 'github' },
			{ label: 'Blog post', href: '/blog/the-notes-remember', icon: 'book' }
		],
		badges: [
			{ kind: 'year', text: '2027' },
			{ kind: 'text', text: 'Peer-reviewed workshop paper' }
		]
	},
	{
		title:
			'Seen but Not Bound: LLM Operations Agents Treat Confirmation Policies as a Caution Dial, Not a Gate',
		authors: ['Nazmus Sakib', 'Md Rizwan Parvez'],
		status: 'under review',
		venue: 'NAACL',
		description:
			'Agents can tell a production target from staging, yet a confirmation rule meant for production shifts their behavior nearly as much everywhere else.',
		links: [
			{ label: 'Code', href: 'https://github.com/TheDeadcoder/OPharm', icon: 'github' },
			{ label: 'Blog post', href: '/blog/seen-but-not-bound', icon: 'book' }
		],
		badges: [{ kind: 'year', text: '2026' }]
	},
	{
		title: 'FaithfulCut',
		authors: ['Nazmus Sakib'],
		status: 'under review',
		venue: 'ICSE 2027 Industry Challenge Track',
		description:
			'Replayed with only the results a deployed selector could see, a leading history-based test selector let nearly three times as many failing builds slip through, while selectors that read the change barely noticed.',
		tags: [
			'Software testing',
			'Continuous integration',
			'Test selection',
			'Evaluation methodology',
			'LLMs',
			'Pre-registered'
		],
		links: [
			{ label: 'Code', href: 'https://github.com/TheDeadcoder/FaithfulCut', icon: 'github' },
			{ label: 'Blog post', href: '/blog/skipped-tests-tell-no-tales', icon: 'book' }
		],
		badges: [{ kind: 'year', text: '2026' }]
	},
	{
		title: 'Luck Is Not Skill: When Do Paired Rollouts Help Group-Relative RL of LLM Agents?',
		authors: ['Nazmus Sakib'],
		status: 'preprint',
		venue: 'arXiv:2609.24144',
		description:
			'Giving every rollout in a GRPO group the same luck lifted success under tool faults from 61.8% to 66.8%, but not under grader noise.',
		tags: [
			'LLM post-training',
			'GRPO',
			'Reinforcement Learning',
			'Stochastic Environment',
			'Common random numbers',
			'Tool-use agents',
			'Pre-registered'
		],
		links: [
			{ label: 'arXiv', href: 'https://arxiv.org/abs/2609.24144', icon: 'arxiv' },
			{ label: 'Code', href: 'https://github.com/TheDeadcoder/paired-rollouts', icon: 'github' },
			{ label: 'Blog post', href: '/blog/luck-is-not-skill', icon: 'book' }
		],
		badges: [
			{ kind: 'year', text: '2026' },
		],
	},
	
	{
		title: 'Clarification Forensics: Does Halting After Clarification Reveal Misunderstanding?',
		description:
			"So far, telling Qwen3.5-9B the file is protected drops its protected-file picks from 27 of 36 to 1, but that alone doesn't show it was confused.",
		status: 'ongoing',
		tags: ['AI safety', 'Interpretability', 'Model forensics', 'Qwen3.5-9B'],
		links: [
			{ label: 'Code', href: 'https://github.com/TheDeadcoder/AI-safety-forensics', icon: 'github' }
		],
		badges: [
			{ kind: 'year', text: '2026' },
		],
	},
	{
		title:
			'MemAgent: A Cache-Inspired Framework for Augmenting Conversational Web Agents With Task-Specific Information',
		authors: ['Nazmus Sakib', 'Protoy Barai', 'Sifat Ishmam Parisa', 'Anindya Iqbal'],
		status: 'published',
		venue: 'WOA 2025, CEUR Workshop Proceedings Vol. 4028',
		venueHref: 'https://ceur-ws.org/Vol-4028/',
		description:
			'MemAgent asks for task details once and caches them with an expiry date, so recurring web tasks took 58% less time in a 15-person study.',
		badges: [
			{ kind: 'year', text: '2025' },
			{ kind: 'text', text: 'Peer-reviewed workshop paper' }
		],
		lines: [
			{
				label: 'Supervised by',
				text: '',
				joiner: ', ',
				people: [
					{
						name: 'Prof. Dr. Anindya Iqbal',
						url: 'https://scholar.google.com/citations?user=jAuiNFgAAAAJ&hl=en'
					}
				]
			},
			{
				label: 'Mentored by',
				text: '',
				joiner: ', ',
				people: [
					{
						name: 'Faria Huq',
						url: 'https://scholar.google.com/citations?user=u-HabqEAAAAJ&hl=en'
					},
					{
						name: 'Abhik Bhattacharjee',
						url: 'https://scholar.google.com/citations?user=J3ScR4cAAAAJ&hl=en'
					}
				]
			}
		],
		venueLogo: woa,
		tags: ['Web agents', 'Agent memory', 'Conversational agents'],
		links: [
			{ label: 'Paper', href: 'https://ceur-ws.org/Vol-4028/paper8.pdf', icon: 'file' },
			{
				label: 'Code',
				href: 'https://github.com/DialogBased-Interaction/Goal_Alignment',
				icon: 'github'
			}
		]
	}
];

/** Papers listed in the About view: every entry except ongoing work. */
export const papers = researchCards.filter((card) => card.status !== 'ongoing');

/** Shown as pills in the About view. */
export const focusAreas = [
	'AI for Software Engineering and SRE',
	'LLM Post-Training',
	'AI Safety',
	'NLP',
	'Agentic Systems',
	'Human-Computer Interaction'
];

export const researchExperience = {
	role: 'Research Intern',
	logo: uiucSrse,
	program: {
		name: 'UIUC++ Summer Research in Software Engineering',
		href: 'https://uiuc-srse.github.io/'
	},
	dates: 'Summer 2026',
	collaboration: {
		label: 'Collaborated with',
		joiner: ' and ',
		people: [
			{
				name: 'Prof. Darko Marinov (UIUC)',
				url: 'https://scholar.google.com/citations?user=x6OIBq4AAAAJ&hl=en'
			},
			{
				name: 'Prof. Tianyin Xu (UIUC)',
				url: 'https://scholar.google.com/citations?user=h5ZyE5wAAAAJ&hl=en'
			},
			{
				name: 'Prof. Wenxi Wang (University of Virginia)',
				url: 'https://scholar.google.com/citations?user=o23gui0AAAAJ&hl=en'
			}
		]
	},
	work: [
		{
			title: 'Turning Failure Postmortems into SRE-Benchmark Problems',
			href: 'https://www.sregym.com/blog/postmortems-to-sre-benchmarks',
			
		},
		{
			title: 'Ongoing work on two projects: a mutant study and a survey with accompanying experiments.',
			kind: 'Ongoing'
		}
	]
};

/** @param {string} name */
const collaborator = (name) =>
	researchExperience.collaboration.people.find((person) => person.name.startsWith(name))?.url ?? '';

/**
 * Current research, shown after the bio in the About view. Strings and links,
 * in the same format as news items.
 */
export const ongoingResearch = [
	'I am currently a research intern in the ',
	{ text: 'UIUC++ Summer Research in Software Engineering program', href: researchExperience.program.href },
	' (SRSE 2026), working with ',
	{ text: 'Prof. Darko Marinov', href: collaborator('Prof. Darko Marinov') },
	' (UIUC) and ',
	{ text: 'Prof. Wenxi Wang', href: collaborator('Prof. Wenxi Wang') },
	' (UVA) on research at the intersection of AI and software engineering.'
];

/**
 * Program committees and reviewing, newest first. Shown under research experience. `href` is
 * optional and links the venue.
 * @type {{ role: string, venue: string, href?: string, detail?: string, year: string }[]}
 */
export const academicService = [
	{
		role: 'Program committee member',
		venue: 'ICSE 2027 Artifact Evaluation Track',
		detail: '49th International Conference on Software Engineering',
		year: '2027'
	}
];

export const researchInterests = [
	{
		name: 'AI for Software Engineering and SRE',
		note: 'Benchmarks, verifiers and testing'
	},
	{ name: 'LLM Post-Training', note: 'Critic-free RL and reward design' },
	{ name: 'AI Safety', note: 'Interpretability and model forensics' },
	{ name: 'Agent Orchestration', note: 'Multi-agent workflows and tool use' },
	{ name: 'Natural Language Processing', note: 'Low-resource and multilingual settings' },
	{ name: 'Human–Computer Interaction', note: 'Agent–human collaboration interfaces' }
];

export const collaborationNote = {
	focus: 'AI for software engineering, LLM post-training and AI safety',
	closing: "If you're working on something adjacent, I'd like to hear about it."
};
