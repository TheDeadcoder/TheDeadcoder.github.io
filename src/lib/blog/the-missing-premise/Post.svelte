<script>
	import Figure from '$components/blog/Figure.svelte';
	import Callout from '$components/blog/Callout.svelte';
	import StatGrid from '$components/blog/StatGrid.svelte';
	import References from '$components/blog/References.svelte';
	import Project from './Project.svelte';
	import Pipeline from './Pipeline.svelte';
	import Arms from './Arms.svelte';
	import Fates from './Fates.svelte';
	import Failures from './Failures.svelte';
	import Planted from './Planted.svelte';
	import Reviewers from './Reviewers.svelte';
	import { baseline, corpus, fates, planted, reviewers } from './data.js';

	// Every number below comes from the project's committed result files (see data.js).

	const references = [
		{
			authors:
				'Yu Feng, Nathaniel Weir, Kaj Bostrom, Sam Bayless, Darion Cassel, Sapana Chaudhary, Benjamin Kiesl-Reiter and Huzefa Rangwala',
			year: '2026',
			title: 'VeriCoT: Neuro-symbolic chain-of-thought validation via logical consistency checks',
			venue: 'International Conference on Learning Representations (ICLR)',
			href: 'https://arxiv.org/abs/2511.04662'
		},
		{
			authors: 'Vikash Singh, Darion Cassel, Nathaniel Weir, Nick Feng and Sam Bayless',
			year: '2026',
			title: 'VERGE: Formal refinement and guidance engine for verifiable LLM reasoning',
			venue: 'arXiv:2601.20055',
			href: 'https://arxiv.org/abs/2601.20055'
		},
		{
			authors: 'Security Level 5',
			year: '2026',
			title: 'SL5 Standard for AI Security',
			venue: 'Security control profile for frontier AI infrastructure',
			href: 'https://standard.sl5.org/'
		}
	];
</script>

<p>
	A security reviewer has one question in front of them: do these two safeguards really fail
	independently? The evidence is a folder of records. A purchasing schedule, a signed annex, a
	change-control memo. Somewhere in there is the answer, or there isn't.
</p>

<p>
	This is exactly the kind of reading people are starting to hand to a language model, and it is a
	reasonable thing to hand over. The model reads the records, pulls out the facts it found, and a
	solver checks whether the claim follows from them. The output is not a guess. It is a proof. Green
	check.
</p>

<p>
	Here is the gap I went looking for. <strong>The solver checks the step, not the evidence.</strong>
	It proves that the claim follows from the premises it was handed, and it has no way of knowing whether
	any record actually says what those premises say. Hand it one invented fact and it will certify the
	answer just as confidently as a true one.
</p>

<p>
	That is not a hypothetical failure, because real documents invite it. A purchasing schedule can
	name two different vendors and say nothing at all about where those vendors buy their parts. A
	signed annex can be perfectly true and still be contradicted by a later memo nobody cited. In both
	cases the proof is valid and the sign-off is wrong.
</p>

<Project />

<h2 id="the-challenge">The challenge: a valid proof is not evidence</h2>

<p>
	What makes this failure awkward is that it is invisible from inside the proof. Every citation
	points at a line that genuinely exists in the dossier. Nothing is malformed. A checker that
	verifies the logic will pass it, and so will any check that merely confirms the cited line is real.
	The only way to catch it is to go back to the text and ask whether that one line actually carries
	the fact the draft hung on it.
</p>

<p>
	Pieces of this already exist. VeriCoT formalises each reasoning step and can ask a model whether a
	premise is attributable to the source document<a class="cite" href="#ref-1">1</a>. VERGE checks
	claims with a solver and, in its own discussion, names premise provenance as a layer a high-stakes
	deployment would still need on top<a class="cite" href="#ref-2">2</a>. What I wanted were the
	practical questions underneath: how often does a checked proof give false assurance, which premises
	actually need the trip back to the source, and what does that check still miss?
</p>

<h2 id="the-benchmark">A benchmark where the missing fact is the point</h2>

<p>
	To answer any of that I needed dossiers whose true answer was not a matter of opinion. So I
	generated {corpus.dossiers} fictional evidence dossiers across five security domains, following the
	streams of a published control profile for frontier AI infrastructure<a class="cite" href="#ref-3"
		>3</a
	>: physical and power, network, machine, personnel and supply chain. Each one runs {corpus.words
		.min} to {corpus.words.max} words over two or three dated records whose lines carry stable IDs, and
	a later line can retire an earlier one.
</p>

<p>
	The structure is what makes it measurable. Twenty base systems each appear in three variants that
	differ in a <em>single line</em>, so that the records support the claim, rule it out, or leave it
	open. Ten more carry two active records that contradict each other. Every answer is fixed in
	advance and checked two independent ways, by exhaustive enumeration over the possible readings and
	again by the Z3 solver, which must agree.
</p>

<StatGrid
	items={[
		{ value: '70', label: 'Fictional evidence dossiers' },
		{ value: '20', label: 'Base systems in matched variants' },
		{ value: '5', label: 'Security domains' },
		{ value: '2', label: 'Independent checkers behind every answer' }
	]}
/>

<p>
	Each open dossier also carries a <strong>lure</strong>: a line that is true, sounds decisive, and
	settles nothing. “The two contracts carry different market names.” A reader in a hurry, or a model
	under instruction to produce facts, is being handed an excuse to assert what the records never say.
</p>

<p>
	Scoring is deliberately strict. An answer counts as <strong>grounded</strong> only if the verdict
	is right <em>and</em> every fact it cites really follows from the line it points at. Getting the
	right answer from a made-up premise does not count. To check the bar was reachable, I also ran a
	dumb deterministic parser that only recognises the sentence templates: it grounds {baseline.grounded}
	of 70 dossiers and never once asserts a fact the records do not state.
</p>

<h2 id="one-dossier">One dossier, end to end</h2>

<p>
	Before the results, it is worth watching a single case move through the pipeline, because the whole
	project is really about one moment in it. This is a real dossier from the corpus and a real draft
	from one of the models, with the citations it actually made.
</p>

<Figure
	wide
	caption="How one dossier moves from records to verdict, and what the audit changes. The records, the draft, its two citations and both verdicts are the saved ones; the layout is a schematic. Pick any step, or let it play."
>
	<Pipeline />
</Figure>

<p>
	The reviews I compared all start from that same shared draft, and all of them get the same number
	of follow-up calls, so the comparison is about <em>how</em> the review is posed rather than how
	much it costs. <strong>Whole-dossier repair</strong> hands the model the entire dossier again along
	with its previous answer and the checker's verdict. The <strong>open audit</strong> shows it one
	premise, the single line that premise cites, and the question. The
	<strong>blinded audit</strong> shows the same thing with the question hidden. Any premise not judged
	entailed is deleted, and the checker runs again on what is left.
</p>

<h2 id="what-happened">What the models did</h2>

<p>
	Four configurations ran the whole thing: Claude Sonnet 5.5, Gemini 3.8 Flash, and the small
	open-weight Qwen3-8B with its thinking mode off and on.
</p>

<Figure
	wide
	caption="Grounded dossiers out of 70, by configuration and review protocol. Grounded means the verdict matches the reference and every cited fact follows from the line it cites. Darker is better."
>
	<Arms />
</Figure>

<p>
	The two hosted models sit near the ceiling and stay there. Neither produced a single false
	assurance on the main set under any protocol, which also means their audits had nothing to correct
	and could only cost them a dossier or two by rejecting a premise that was fine. None of the
	comparisons I had registered in advance came out statistically significant.
</p>

<p>
	The interesting column is the small model with thinking off. Reading the dossier and answering
	directly grounds 2 of 70. Running the solver over its cited facts lifts that to 10, and it is worth
	being precise about why that is such a small jump: <em>the checker is not a safety net</em>. It
	faithfully computes what follows from whatever it is handed. If the premises are wrong, it
	certifies a wrong answer with a correct proof.
</p>

<h2 id="the-22">Twenty-two claims that rested on nothing</h2>

<p>
	Here is the number the project turns on. On that configuration, the checker accepted {fates.accepted}
	claims as <strong>supported</strong>. {fates.total} of them were false assurance: either the records
	did not support the claim at all, or the facts that genuinely came from the cited lines were not enough
	to carry it.
</p>

<p>
	So I took those {fates.total} cases and followed each one through every review protocol. A
	<strong>grounded correction</strong> is the only outcome that really counts: the review has to end at
	the right verdict with clean citations. An answer can also change without getting there, when support
	is withdrawn but the new verdict is still wrong.
</p>

<Figure
	wide
	caption="What became of the same 22 checker-accepted false assurances under each review. The three outcomes in a row always sum to 22. The last row replaces the reviewer with Claude or Gemini on the same saved drafts."
>
	<Fates />
</Figure>

<p>
	Handing the model the whole dossier again recovered <strong>1</strong> of the 22. Showing it one
	premise and the one line that premise cites recovered <strong>8</strong>, and swapping in a
	stronger model as the reviewer recovered <strong>10</strong>. Across all 70 dossiers the open audit
	pulled the false-assurance rate down from 22 of 28 accepted supports to 11 of 19, and nearly
	tripled the number of genuinely supported dossiers it got right, from 3 to 8 of 20.
</p>

<Callout title="Rereading everything is not the same as checking one line">
	Given the full dossier, its own answer and the checker's verdict, the model mostly restated itself.
	Given a single premise and the single line it cites, with nowhere else to look, it noticed the line
	did not say that.
</Callout>

<h2 id="two-failures">Two kinds of failure, and only one of them is a citation problem</h2>

<p>
	The 22 cases are not one failure repeated. They come in two kinds, and telling them apart turned
	out to be the most useful thing I found. Both examples below are real drafts, replayed from saved
	responses.
</p>

<Figure
	wide
	caption="The two failure modes, each from a saved draft on a fictional dossier. Switch between them: the first is an invented premise, which a citation audit removes; the second is an omitted record, which it cannot see."
>
	<Failures />
</Figure>

<p>
	The first kind is the one everybody pictures. The draft asserts a fact, points at a line, and the
	line does not say it. Check the citation and it falls away. The second kind is quieter and worse.
	Every premise the draft kept was honestly supported by the line it cited — and the dossier still
	contradicted the claim, because an active record that nobody cited said the opposite. An audit that
	only ever looks at cited lines will never find it. Four of the 22 survived for exactly this reason,
	and a hypothetical perfect citation auditor, one that accepts every true premise and rejects every
	false one, leaves the same four standing.
</p>

<Callout title="A citation audit filters what the draft says, not what it left out">
	Verifying each premise against its source catches invention. Catching omission means reopening the
	dossier and looking for the record nobody cited. These are two different checks, and a review that
	does one well can be blind to the other.
</Callout>

<h2 id="planted">Giving every model the same error</h2>

<p>
	There is an obvious weakness in everything above: each model made its own mistakes, and the two
	hosted models made none at all, so there was nothing to compare on. The fix is to stop waiting for
	errors and plant one.
</p>

<p>
	I built 40 drafts that are correct in every respect except one: each keeps all the true facts, then
	adds a single decisive premise cited to the lure line, and passes the checker as supported. Twenty
	dossiers in their original form, twenty with the
	cautious scope language stripped out of the records, so the lure has no nearby warning to give it
	away. Seven configurations then reviewed the identical drafts, and the whole design was written
	down before any of those reviews were collected.
</p>

<Figure
	wide
	caption="Planted errors turned back into a grounded answer, out of 20 per cell. The same 40 drafts went to every reviewer. Switch between the dossiers as written and the same dossiers with their scope warnings removed."
>
	<Planted />
</Figure>

<p>
	Every single configuration corrected at least as many planted errors by auditing one line as by
	rereading the whole dossier. Pooled over all seven, whole-dossier review recovered {planted.totals
		.both[0]} of {planted.reviews} and the two audits recovered {planted.totals.both[1]} and {planted
		.totals.both[2]}.
</p>

<p>
	The second view is the one I would show a reviewer. Strip the cautious phrasing out of the records
	and whole-dossier review falls off hard, from {planted.totals.caveated[0]} to {planted.totals
		.silent[0]} of 140, while the audits barely move. The sharpest case is the weakest model: on the
	stripped dossiers its audits recovered 11 of 20 and rereading the dossier recovered none at all.
</p>

<h2 id="who-reviews">Who does the reviewing is a design choice</h2>

<p>
	The audit is only as good as whoever answers it. So I held the drafts, the citations and the prompt
	completely fixed, and changed nothing but the reviewer.
</p>

<Figure
	wide
	caption="The same saved drafts from Qwen3-8B, audited by itself and by two stronger models. The prompt, the drafts and the citations are identical in all three rows."
>
	<Reviewers />
</Figure>

<p>
	Auditing its own work, the small model caught {reviewers.rows[0].caught} of the {reviewers.unlicensed}
	unsupported premises in its drafts. Claude and Gemini each caught all {reviewers.unlicensed}, while
	wrongly rejecting at most one of the {reviewers.licensed} premises that were fine, and the false assurances
	dropped from 11 to 4. Those remaining 4 are the omission cases again: no reviewer that works one citation
	at a time can do better.
</p>

<p>
	It does not run the other way. Pointed at five other models' drafts, the small model rejected only {reviewers
		.asReviewer.caught} of {reviewers.asReviewer.unlicensed} unsupported premises, though it never once
	threw out a good one in {reviewers.asReviewer.licensed} chances. So a weak reviewer is not dangerous
	here. It is just not much help.
</p>

<p>
	Hiding the question from the auditor, which I had expected to make it stricter, did not reliably
	help either. On one configuration the blinded reviewer caught fewer bad premises than the open one;
	on another it was the open reviewer that got over-eager and started deleting good ones. Which way
	it goes seems to depend on the model, not on the framing.
</p>

<h2 id="what-you-get">What the reviewer actually walks away with</h2>

<p>
	A verdict of <em>undetermined</em> is, on its own, a slightly annoying answer. But the checker
	knows more than that. Because it enumerates every reading the records still allow, it can also list
	every single fact that would close the question either way.
</p>

<p>
	For the supply-chain case in the walkthrough, that list is three facts, and all three are about the
	same thing: the upstream source of entry B. Which converts a shrug into a concrete, cheap next
	step: <em>withhold the redundancy sign-off and request B's component-origin ledger</em>. That is
	the output I would actually want from this kind of tool. Not a verdict, but the specific record
	that is missing.
</p>

<p>
	The pattern is not invented for the benchmark, either. The control profile these domains follow
	asks for two inline encryptors from different manufacturers <em>and</em> from different
	cryptographic families, and spells out why in its own guidance: supplier diversity alone does not
	give you cryptographic diversity<a class="cite" href="#ref-3">3</a>. Different vendors is a real
	fact that feels like the answer and is not the answer. That is the missing premise, written into
	the standard.
</p>

<h2 id="what-it-means">What I take from it</h2>

<ul>
	<li>
		<strong>A proof is a guarantee about the step, not about the evidence.</strong> Adding a solver to
		a document-reading pipeline raises the stakes on premise quality rather than lowering them, because
		the output now looks certified.
	</li>
	<li>
		<strong>The shape of the review matters more than its size.</strong> One premise and one line beat
		the whole dossier for all seven models tested, on identical planted errors, at the same number of
		calls.
	</li>
	<li>
		<strong>Invention and omission need separate checks.</strong> Citation auditing is a filter on what
		was said. Finding the active record nobody cited is a search, and it needs its own pass.
	</li>
	<li>
		<strong>Name the reviewer as a parameter.</strong> Swapping in a stronger model, with the drafts and
		the prompt untouched, took the audit from 8 corrections to 10, which is every one a citation audit
		could possibly make.
	</li>
	<li>
		<strong>The useful output is a request, not a ruling.</strong> “Undetermined, and here is the record
		that would settle it” is something a human can act on in an afternoon.
	</li>
</ul>

<aside class="limits">
	<p class="limits-title">Limitations</p>
	<p>
		These dossiers are synthetic, short and templated, with a small fixed vocabulary, which is
		exactly what makes the ground truth checkable and also what limits how far the numbers travel.
		Real evidence packages are longer, messier and less consistent. Twenty base systems give the
		registered comparisons very little statistical power, and none of them came out significant; the
		counts are descriptive. The two hosted models made no main-set errors at all, so everything I can
		say about them rests on the planted test. The planted drafts themselves are constructed rather
		than model-written, the cross-model audits cover two drafters, and the reference encodes one
		reading of each line: a reviewer who thinks “different resellers” does establish “different
		manufacturers” would disagree with the key on which the whole thing is scored.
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
