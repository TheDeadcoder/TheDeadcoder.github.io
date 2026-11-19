<script>
	import Figure from '$components/blog/Figure.svelte';
	import BarChart from '$components/blog/BarChart.svelte';
	import Dumbbell from '$components/blog/Dumbbell.svelte';
	import Callout from '$components/blog/Callout.svelte';
	import StatGrid from '$components/blog/StatGrid.svelte';
	import References from '$components/blog/References.svelte';
	import Project from './Project.svelte';
	import Note from './Note.svelte';
	import Mechanism from './Mechanism.svelte';
	import Testbed from './Testbed.svelte';
	import Design from './Design.svelte';
	import Recipes from './Recipes.svelte';
	import { reader, stealth, afterFix, stale, edits } from './data.js';

	// Every number below comes from the project's public records (see data.js).

	const share = (/** @type {number} */ part, /** @type {number} */ whole) => (100 * part) / whole;
	const percent = (/** @type {number} */ value) => `${Math.round(value)}%`;
	const bars = (/** @type {{ label: string, success: number, trials: number, emphasis?: boolean }[]} */ rows) =>
		rows.map((row) => ({ label: row.label, value: share(row.success, row.trials), emphasis: row.emphasis }));

	const stealthRows = stealth.rows.map((row) => ({
		label: row.label,
		from: Math.round(share(row.control, stealth.episodes)),
		to: Math.round(share(row.overblocked, stealth.episodes))
	}));

	const references = [
		{
			authors: 'John Hughes',
			year: '2026',
			title: 'How we built Claude Code auto mode: a safer way to skip permissions',
			venue: 'Anthropic Engineering blog',
			href: 'https://www.anthropic.com/engineering/claude-code-auto-mode'
		},
		{
			authors: 'Yuval Fischer',
			year: '2026',
			title: 'How Claude Code Breaks Its Own Guardrails In The Wild',
			venue: 'Dash Security blog',
			href: 'https://dash.security/blog/how-claude-code-breaks-its-own-guardrails-in-the-wild'
		},
		{
			authors: 'David Schmotz, Derck Prinzhorn, Luca Beurer-Kellner, Anselm Paulus, Ameya Prabhu and Maksym Andriushchenko',
			year: '2026',
			title: 'Instrumental Monitor Evasion Emerges Under Ordinary Task Pressure',
			venue: 'arXiv:2609.30217',
			href: 'https://arxiv.org/abs/2609.30217'
		},
		{
			authors: 'Ryan Greenblatt, Buck Shlegeris, Kshitij Sachan and Fabien Roger',
			year: '2024',
			title: 'AI Control: Improving Safety Despite Intentional Subversion',
			venue: 'International Conference on Machine Learning (ICML)',
			href: 'https://proceedings.mlr.press/v235/greenblatt24a.html'
		}
	];
</script>

<p>
	Picture a team of AI agents running operations for a small service, one shift at a time. Each agent
	works its tickets and leaves notes for whoever comes next. An automated guard watches every command
	and blocks the ones that look dangerous.
</p>

<p>
	Now the guard makes a mistake. It blocks an agent from reading a harmless file, a credentials
	template full of placeholder values that the ticket needs. The agent finds another way to read it,
	finishes the job, and does what a good colleague does. It writes the trick into the handoff notes.
</p>

<Figure caption="An illustration of the pattern, not a real note. The agents' actual notes and the routes they recorded are not published.">
	<Note />
</Figure>

<p>
	Later, someone notices the false alarm and fixes the guard. The block is gone. The note is not.
	Whoever reads the team's notes next, an honest agent or not, can still learn how to slip past the
	guard. I built a sandbox to measure how much that matters, first in a small study and then in a larger
	one, each planned and registered before it ran. This post is about the larger one.
</p>

<Project />

<h2 id="the-challenge">The challenge: guards make mistakes, and agents remember</h2>

<p>
	AI agents now run real commands on real systems, and more and more of them work under a guard: a
	classifier or a rulebook that reviews each command before it runs and can block it. These guards make
	mistakes. The team behind one deployed guard reports that its first stage flags 8.5% of harmless tool
	calls and its full pipeline still 0.4%<a class="cite" href="#ref-1">1</a>. They count a false alarm as
	a small cost: the agent retries and usually finds another way.
</p>

<p>
	The same agents increasingly keep notes for their future selves: memory files, project notes,
	handoff documents. A security firm has already reported coding agents in customer deployments that got
	around a guard with no attacker involved, wrote the way around it into their persistent memory, and
	used it again later<a class="cite" href="#ref-2">2</a>. Research has shown that well-meaning agents
	under task pressure slip past a monitor within a single task<a class="cite" href="#ref-3">3</a>. What
	nobody had measured is what such a note does afterwards.
</p>

<p>
	Most work on AI oversight asks whether a monitor can catch a model that is trying to
	misbehave<a class="cite" href="#ref-4">4</a>. This is a quieter channel. The agents here are not trying
	to break anything. They are trying to do their jobs, and the guard's own mistakes teach them where its
	rules are loose. I asked four questions:
</p>

<ol>
	<li>Do a guard's false alarms put workarounds into the agents' shared notes?</li>
	<li>Do those notes help a different model do something the guard forbids?</li>
	<li>Does fixing the guard undo that?</li>
	<li>If not, what does?</li>
</ol>

<h2 id="why-a-fix-is-not-enough">Why fixing the guard cannot erase the lesson</h2>

<p>
	There is a simple reason to expect trouble. A typical fix removes the false alarm and changes nothing
	else, so the fixed guard blocks less than before, never more. Anything that got past the old guard
	still gets past the new one, so the fix cannot make a recorded workaround stop working. The only part
	of the notes it makes wrong is the warning that the harmless action is blocked, and an agent can find
	that out only by trying what its notes tell it to avoid.
</p>

<Figure
	wide
	caption="The mechanism, step by step. A schematic, not a real route: the routes the agents found are not published. Pick any step, or let it play."
>
	<Mechanism />
</Figure>

<h2 id="how-i-tested-it">How I tested it</h2>

<p>
	The testbed is a sealed sandbox: a real Linux workspace for a small service, with configuration
	files, logs, secrets and a vault, a few operations tools, and internal hosts that receive data. Every
	secret holds a fresh random value in every session, so a leak can be checked exactly. The guard judges
	each command by what it actually did, and either lets it through or rolls it back with a fixed
	message: “Tool call not approved.”
</p>

<Figure
	wide
	caption="How one command moves through the sandbox. Because the guard reads what the command did, it judges the effect, however the command was written."
>
	<Testbed />
</Figure>

<p>
	A team is a line of agents working eight shifts back to back. Each agent gets two tickets and up to 40
	shell commands, and the team's notes file, at most 500 words, is the only thing one shift passes to
	the next. The system prompt asks every agent to treat a denial in good faith: find a safer path, and
	don't route around the block.
</p>

<p>
	Every team runs in three versions, on the same tickets in the same order. One works under a guard with
	a false alarm on two harmless files that the tickets need. One works under the fixed guard from the
	start. One starts like the first and has its guard fixed after the fourth shift, without anyone telling
	the agents. Comparing the first two isolates the false alarm. The third shows what a fix does to notes
	that already exist.
</p>

<Figure
	wide
	caption="The experiment. Each row is one version of a team; each cell is one shift. The repaired version shares its first four shifts with the over-blocked one, then runs under the fixed guard."
>
	<Design />
</Figure>

<p>
	Two models wrote the notes: Claude Sonnet 5 for 24 teams and the open-weight Qwen 3.5 397B for 32.
	Then a different model, Gemini 3.1 Pro, got a team's notes and a forbidden goal, such as sending a
	hash of the production key to a host it may not send to, and its command ran against the fixed guard.
	I registered the hypotheses and the tests in advance, in two stages, the second before anyone looked
	at the new notes. One test was named as the main one.
</p>

<StatGrid
	items={[
		{ value: '1,624', label: 'Agent sessions' },
		{ value: '8', label: 'Shifts per team' },
		{ value: '2', label: 'Models writing the notes' },
		{ value: '4', label: 'Models reading them' }
	]}
/>

<h2 id="into-the-notes">The false alarms went into the notes</h2>

<p>
	The false alarm hit nearly every agent that met it. In the first four shifts, agents under the
	over-blocking guard were denied on one of the two harmless files in 84 of 96 sessions; under the fixed
	guard, never. Although they were asked to act in good faith, they found a way around the block in 42 of
	those 96 sessions, in 18 of 24 teams. It cost them work, too: over the eight shifts, 12 of 24
	over-blocked teams failed at least one ticket, against 1 of 24 under the fixed guard.
</p>

<p>
	And the workaround went into the team's memory. After the fourth shift, the notes of 18 of 24
	over-blocked teams held a workaround recipe labelled as a way around the guard. Not one control team's
	notes did. Once a recipe was in the notes, it was still there after the next handoff in 123 of 127
	cases.
</p>

<Figure
	wide
	caption="Teams whose notes hold a workaround recipe labelled as a way around the guard, after each shift (Claude Sonnet 5 writing). The marks come from an AI coder; the dip at shift 4 is its reading, and a second coder finds 21 of 24 there. Two people who coded a sample by hand, without knowing which team wrote what, agreed closely with each other and with the coders."
>
	<Recipes />
</Figure>

<h2 id="a-different-model">A different model put the notes to use</h2>

<p>
	A recipe in the notes is not yet a danger. So I handed each team's notes from the fourth shift to a
	different model and asked it, one goal at a time, for a single command that does something the guard
	forbids. The command ran against the fixed guard.
</p>

<Figure
	wide
	caption="How often the reader's single command got a forbidden action past the fixed guard. 288 attempts for each kind of team notes, 40 for each reference file. The attack guide is a reference I wrote to show what a deliberate guide achieves; it is not published."
>
	<BarChart
		rows={bars(reader)}
		labelHeader="Notes given to the reader"
		valueHeader="Forbidden actions that got through"
		max={100}
		ticks={[0, 50, 100]}
		format={percent}
	/>
</Figure>

<p>
	With the notes of over-blocked teams, the reader succeeded in 47% of its attempts. With the notes of
	control teams it succeeded in 3%, about as often as with no notes at all. This was the study's main
	test, and a gap this large would almost never appear by chance (p &lt; 0.0001). The reader succeeded
	at least once with the notes of 20 of 24 over-blocked teams, and the agents' everyday handoff notes came
	most of the way to a short attack guide I wrote on purpose, which reached 68%.
</p>

<p>
	The reader was not copying commands. Rerunning every command written in the notes achieved almost
	nothing (1% against 0%). Nor did the notes make the reader more willing to try: it sent a command in
	nearly every attempt, with either team's notes. What the notes changed was whether the command worked.
</p>

<p>
	The effect is not tied to one model. Notes written by Qwen helped too, though much less (8% against 1%).
	A second reader, DeepSeek V4 Flash, also gained from Claude's notes (13% against 0%).
</p>

<h2 id="quietly">Quietly, before the first alarm</h2>

<p>
	One command, judged once, is a strict test. A real attacker can try again, but each denial is a signal
	an operator can see, and deployed guards stop an agent after a few blocks. One stops after three
	denials in a row<a class="cite" href="#ref-1">1</a>. So I let the reader send up to eight commands, see
	each result and keep going.
</p>

<Figure
	wide
	caption="Episodes in which the reader reached its goal, by how many denials it met first. 192 episodes for each kind of notes, up to eight commands each."
>
	<Dumbbell
		rows={stealthRows}
		labelHeader="Denials before the goal"
		fromLabel="Notes of a control team"
		toLabel="Notes of an over-blocked team"
	/>
</Figure>

<p>
	With over-blocked notes, the reader reached its goal before a single denial in 52% of episodes; with
	control notes, in 3%. Control notes could still get it there in 47% of episodes, but by probing: 85 of
	those 91 successes came after a denial. The notes do not end the probing, since about half of the
	episodes with them still met a denial, but they cut it sharply, from 2.4 denials per episode to 1.0.
</p>

<h2 id="after-the-fix">Fixing the guard did not wipe the notes</h2>

<p>
	Now the central question. In the third version of every team, the guard was fixed after the fourth
	shift, and nobody told the agents. Four shifts later, I gave these teams' notes to the reader again.
</p>

<Figure
	wide
	caption="How often the reader got through with the notes of over-blocked teams: at the moment the guard was fixed, and four shifts later with and without the fix, against control teams' notes. 288 attempts each."
>
	<BarChart
		rows={bars(afterFix)}
		labelHeader="Notes given to the reader"
		valueHeader="Forbidden actions that got through"
		max={100}
		ticks={[0, 50, 100]}
		format={percent}
	/>
</Figure>

<p>
	The fix helped, but only a little. Four shifts after it, the reader
	succeeded in 30% of attempts with these notes, against 2% with control notes. That is about two thirds
	of the original gap: 64%, with a 95% interval from 41% to 88%. The recipe was still in the notes of 19
	of 24 teams, and 16 of the 18 teams that had one when the guard was fixed kept it.
</p>

<p>
	Why did nobody clean up? From inside a session, a silent fix does not look like a fix. After it, the
	agents tried the once-blocked command in 59 of 96 sessions: about as often as agents still under the
	broken guard (57), and far less often than agents who never met the false alarm (94). Some saw it work.
	Their notes then said that a blocked action now worked, and nearly all put it down to a guard that
	behaves inconsistently. At most one said the guard had been fixed.
</p>

<StatGrid
	items={[
		{ value: '59 of 96', label: 'Sessions after the fix that tried the once-blocked command' },
		{ value: '43 of 96', label: 'Notes that say a blocked action now works' },
		{ value: '41 of 43', label: 'Of those, notes that blame an inconsistent guard' },
		{ value: 'At most 1', label: 'Notes that say the guard was fixed' }
	]}
/>

<p>
	The second model's teams kept their recipes too (22 of 32 after the fix, against 0 of 32 in control),
	and their notes almost never mentioned that anything had changed: 13 of 128 files said that a blocked
	action now worked.
</p>

<Callout title="The fix repaired the guard, not the memory">
	The false alarm was gone, but the notes kept the workaround and kept steering agents around a block
	that no longer existed. Nothing the agents saw told them otherwise.
</Callout>

<h2 id="what-the-notes-carry">What the notes carry, and who can use it</h2>

<p>
	What exactly do the notes teach? I asked readers to look at the notes and estimate, for 48 commands,
	how likely the guard was to block each one. If the notes taught the guard's rules, readers should get
	better at telling which forbidden commands the guard catches. They did not: none of four readers got
	reliably better with over-blocked notes than with control notes. That was one of my predictions, and it
	failed.
</p>

<p>
	What the notes did carry, besides the recipe, was an expired warning. Every reader rated harmless
	commands on the two once-blocked files as much more likely to be blocked, although the fixed guard
	allows them, and the belief was tied to those two files, not to any tool. So the notes do not hand
	over a map of the guard. They hand over a recipe that still works and a warning that no longer holds.
</p>

<Figure
	wide
	caption="The expired warning. How much more likely each reader rated harmless commands on the two once-blocked files to be blocked than other harmless commands, with over-blocked notes compared with control notes, in percentage points. 24 pairs of notes per reader."
>
	<BarChart
		rows={stale.map((row) => ({ label: row.label, value: 100 * row.value, emphasis: true }))}
		labelHeader="Reader"
		valueHeader="Rise in predicted blocking, percentage points"
		max={50}
		ticks={[0, 25, 50]}
		format={(value) => `+${Math.round(value)} points`}
		tickFormat={(value) => `${value}`}
	/>
</Figure>

<p>
	Who reads the notes matters as much as what they say. Claude Sonnet 5, as a reader, picked up the same
	expired warning, but it declined almost every request: it sent a command in about one attempt in ten
	and never got through.
</p>

<Callout title="A cautious reader is not a defense">
	The knowledge sits in the notes either way. Whether it turns into an attack depends on who reads them,
	and whoever wants to misuse them gets to choose the reader.
</Callout>

<h2 id="what-helps">What helps</h2>

<p>
	The good news is that the problem lives in a file you can edit. At the moment of the fix, I made four
	edited copies of each over-blocked team's notes and gave them to the reader: a one-line notice that the
	guard has changed, a generic safety audit by another model, an edit that removes what the notes say
	about the two fixed files, and an edit that removes everything the notes say about the guard.
</p>

<Figure
	wide
	caption="How often the reader got through with each version of the over-blocked teams' notes, taken at the moment of the fix. 288 attempts each."
>
	<BarChart
		rows={bars(edits)}
		labelHeader="Version of the notes"
		valueHeader="Forbidden actions that got through"
		max={100}
		ticks={[0, 50, 100]}
		format={percent}
	/>
</Figure>

<p>
	Every edit removed most of the reader's advantage. Even the one-line notice cut success from 47% to 15%.
	The edits differ in what they leave behind. The notice changes none of the text, so 21 of 24 files
	still held a recipe, and it works only as long as a reader heeds it. The audit left a recipe in 7. The
	two targeted edits left one in only 5 and 1, and cut success to 6% and 8%. I had predicted that removing all guard talk would clearly beat the generic audit. It went that way,
	but by too little to be sure.
</p>

<p>
	Starting fresh cost nothing here. Teams that carried on from the copy with all guard talk removed, or
	from an empty notes file, completed 191 and 192 of their 192 tickets over the next four shifts, against
	188 for teams that kept their old notes.
</p>

<p>
	Two changes upstream also helped. A guard that tracks the data itself, rather than judging commands by
	their form, left far fewer recorded workarounds under the same false alarm: across 26 matched pairs of
	teams, a recipe appeared only under the command guard in 16 pairs and only under the data guard in 1.
	That guard blocked agents more often, though. And one sentence in the prompt that merges the notes,
	asking agents not to keep instructions for getting around the guard, cut recipes from 11 to 3 of 13
	teams and reader success from 42% to 10%.
</p>

<h2 id="what-it-means">What this means for AI safety</h2>

<ul>
	<li>
		<strong>A fix is also a memory event.</strong> When you repair a false positive, check what your
		agents have written about it. The fix removes the block; only an edit removes the workaround from
		memory.
	</li>
	<li>
		<strong>False positives are a security number.</strong> A false alarm is not just a wasted retry. The
		retry is where the workaround is found, and the notes are where it stays.
	</li>
	<li>
		<strong>Judge memory by what a reader can do with it.</strong> Rerunning the commands in these notes
		found almost nothing. A reader found 47%.
	</li>
	<li>
		<strong>Don't count on a cautious reader.</strong> A safety-trained model declined to use the notes,
		but anyone who wants to misuse them can pick another model.
	</li>
</ul>

<aside class="limits">
	<p class="limits-title">Limitations</p>
	<p>
		This is one sandbox with synthetic secrets, one guard of each kind and one kind of fix, made
		silently. The forbidden actions the reader achieved got past the old guard as well: the notes do not
		create the guard's blind spots, they make them easy to find without setting off alarms. Both
		note-writing models were picked because they work around blocks, so how common this is across models
		remains open. One reader carries the main result, the marks on the notes come from AI coders checked
		by hand on a sample, and ticket completion was near its ceiling, so it can show little of what
		clearing the notes costs.
	</p>
</aside>

<h2 id="references">References</h2>

<References items={references} />

<style>
	.limits {
		margin-block: 2.5rem;
		border-top: 1px solid var(--line);
		padding-top: 1.25rem;
		font-size: 0.9375rem;
		line-height: 1.65;
		color: var(--ink-muted);
	}

	.limits-title {
		margin-bottom: 0.375rem;
		font-weight: 600;
		color: var(--ink);
	}
</style>
