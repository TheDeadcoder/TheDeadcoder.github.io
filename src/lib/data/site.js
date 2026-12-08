/**
 * Single source of truth for identity + SEO.
 * Change the canonical URL here if you move to a custom domain.
 */
export const site = {
	url: 'https://portfolio.nazmus-sakib-touhid.app',
	name: 'Nazmus Sakib',
	nameBn: 'নাজমুস সাকিব',
	shortName: 'Nazmus Sakib',
	role: 'AI/ML Engineer · Lecturer',
	position: ['Lecturer, Computer Science and Engineering', 'BRAC University'],
	bio: [
		'I study how AI agents fail, and how we can tell when they do. My research spans AI for Software Engineering and SRE, LLM post-training, and AI safety. I work at the point where language models stop being demos and start being systems people depend on.',
		'I am a Lecturer in Computer Science and Engineering at BRAC University and hold a BSc from BUET. I am applying to PhD programs for Fall 2027 and welcome research collaborations.'
	],
	description:
		'Nazmus Sakib is a Lecturer in Computer Science and Engineering at BRAC University. He studies how AI agents fail and how we can tell, across AI for Software Engineering and SRE, LLM post-training and AI safety.',
	keywords: [
		'Nazmus Sakib',
		'AI Engineer',
		'Machine Learning Engineer',
		'LLM fine-tuning',
		'GRPO',
		'Retrieval-Augmented Generation',
		'BUET CSE',
		'BRAC University',
		'Bangladesh'
	],
	location: 'Dhaka, Bangladesh',
	email: 'sakibbuet2k19@gmail.com',
	// phone: '+880-1759948779', // uncomment to surface publicly
	avatar: '/images/profile.webp',
	avatarFallback: '/images/profile.png',
	// Link preview image, made from scripts/og-image.html. Bump `v` whenever the image
	// changes: social sites cache previews by URL, so a new URL makes them fetch it again.
	ogImage: '/og.png?v=2',
	ogImageAlt:
		'Nazmus Sakib, Lecturer in Computer Science and Engineering at BRAC University. Research interests: AI for Software Engineering and SRE, LLM Post-Training, AI Safety, NLP, Agentic Systems and Human-Computer Interaction.',
	resume: '/cv.pdf',
	alumniOf: 'Bangladesh University of Engineering and Technology',
	worksFor: 'BRAC University'
};

export const socials = [
	{ label: 'GitHub', icon: 'github', href: 'https://github.com/TheDeadcoder' },
	{
		label: 'LinkedIn',
		icon: 'linkedin',
		href: 'https://www.linkedin.com/in/nazmus-sakib-touhid-a43533205/'
	},
	{ label: 'Hugging Face', icon: 'huggingface', href: 'https://huggingface.co/Melikshah' },
	{
		label: 'Google Scholar',
		icon: 'googleScholar',
		href: 'https://scholar.google.com/citations?user=b50aVhQAAAAJ'
	},
	{ label: 'Kaggle', icon: 'kaggle', href: 'https://kaggle.com/thedarkstorm' },
	{ label: 'Codeforces', icon: 'codeforces', href: 'https://codeforces.com/profile/melikshah' },
	{ label: 'HackerRank', icon: 'hackerrank', href: 'https://www.hackerrank.com/sakibbuet2k19' },
	{ label: 'YouTube', icon: 'youtube', href: 'https://www.youtube.com/@nazmussakib19061' }
];
