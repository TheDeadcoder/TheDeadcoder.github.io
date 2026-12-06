<script>
	import { onMount } from 'svelte';

	// The Aspen dossier, step by step. The records, the draft, the two citations and both
	// verdicts are the saved ones; the layout is a schematic.
	const steps = [
		{
			title: 'Two records',
			text: 'One names the source of entry A. One is about contract names, and names no source at all.',
			legs: [],
			duration: 900
		},
		{
			title: 'The model drafts',
			text: 'It reads the records and returns the facts it found, each citing one line, then a verdict.',
			legs: ['extract']
		},
		{
			title: 'One citation does not hold',
			text: 'The second premise says B’s source is V. The line it cites never says so.',
			legs: ['cite']
		},
		{
			title: 'The solver certifies it',
			text: 'With both premises only one reading survives, the claim holds in it, and the check comes back supported.',
			legs: ['toChecker', 'toVerdict']
		},
		{
			title: 'The audit reads the line',
			text: 'A reviewer sees one premise and the single line it cites, nothing else, and finds it unsupported.',
			legs: [],
			duration: 1100
		},
		{
			title: 'The question reopens',
			text: 'Drop the premise and both readings return. One survives the loss, one does not: undetermined.',
			legs: ['toVerdict'],
			duration: 700
		}
	];
	const last = steps.length - 1;
	const tone = { extract: 'muted', cite: 'risk', toChecker: 'muted', toVerdict: 'muted' };
	const hold = 1800;

	/** @type {Record<string, SVGPathElement>} */
	const paths = {};
	/** @type {HTMLElement} */
	let root;

	let step = $state(last);
	let arrived = $state(true);
	let playing = $state(false);
	/** @type {{ x: number, y: number, tone: string } | null} */
	let token = $state(null);

	let frame = 0;
	let timer = 0;
	let reduced = false;

	const reached = (/** @type {number} */ i) => step > i || (step === i && arrived);
	const started = (/** @type {number} */ i) => step >= i;
	const ease = (/** @type {number} */ t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

	// The invented premise is live from step 2 until the audit deletes it at step 4.
	let invented = $derived(started(2) && !started(4));
	let certified = $derived(reached(3) && !started(5));
	let verdict = $derived(certified ? 'supported' : reached(5) ? 'undetermined' : '');

	function stop() {
		cancelAnimationFrame(frame);
		clearTimeout(timer);
	}

	function finish() {
		token = null;
		arrived = true;
		if (playing)
			timer = window.setTimeout(
				() => show(step === last ? 0 : step + 1),
				step === last ? hold + 1400 : hold
			);
	}

	/** @param {number} duration @param {(t: number) => void} each */
	function run(duration, each) {
		const start = performance.now();
		const tick = (/** @type {number} */ now) => {
			const t = Math.min(1, (now - start) / duration);
			each(t);
			if (t < 1) frame = requestAnimationFrame(tick);
			else finish();
		};
		frame = requestAnimationFrame(tick);
	}

	/** @param {number} i */
	function show(i) {
		stop();
		step = i;
		arrived = false;
		token = null;
		if (reduced) {
			arrived = true;
			return;
		}
		const { legs, duration = 0 } = steps[i];
		if (!legs.length) {
			run(duration, () => {});
			return;
		}
		const lengths = legs.map((leg) => paths[leg].getTotalLength());
		const times = lengths.map((length) => Math.max(620, length * 5));
		const total = times.reduce((a, b) => a + b, 0);
		run(total, (t) => {
			let at = t * total;
			let k = 0;
			while (k < legs.length - 1 && at > times[k]) at -= times[k++];
			const point = paths[legs[k]].getPointAtLength(ease(Math.min(1, at / times[k])) * lengths[k]);
			token = { x: point.x, y: point.y, tone: tone[/** @type {keyof typeof tone} */ (legs[k])] };
		});
	}

	function toggle() {
		playing = !playing;
		if (playing) show(step === last && arrived ? 0 : step);
		else {
			stop();
			token = null;
			arrived = true;
		}
	}

	/** @param {number} i */
	function pick(i) {
		playing = false;
		show(i);
	}

	onMount(() => {
		reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduced) return;
		step = 0;
		arrived = false;
		let first = true;
		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting && first) {
					first = false;
					playing = true;
					show(0);
				} else if (!entry.isIntersecting && playing) {
					stop();
					timer = 0;
					playing = false;
					first = true;
					arrived = true;
					token = null;
				}
			},
			{ threshold: 0.3 }
		);
		observer.observe(root);
		return () => {
			observer.disconnect();
			stop();
		};
	});
</script>

<div class="pipe" bind:this={root}>
	<div class="stage">
		<svg
			viewBox="0 0 360 338"
			role="img"
			aria-label="Animated diagram of one dossier moving through the pipeline. The steps are listed next to it."
		>
			<defs>
				<marker
					id="pipe-arrow-muted"
					viewBox="0 0 8 8"
					refX="7"
					refY="4"
					markerWidth="7"
					markerHeight="7"
					orient="auto-start-reverse"
				>
					<path d="M0 0 L8 4 L0 8 z" class="head muted" />
				</marker>
				<marker
					id="pipe-arrow-risk"
					viewBox="0 0 8 8"
					refX="7"
					refY="4"
					markerWidth="7"
					markerHeight="7"
					orient="auto-start-reverse"
				>
					<path d="M0 0 L8 4 L0 8 z" class="head risk" />
				</marker>
			</defs>

			<!-- The records. -->
			<g class="node">
				<rect x="4" y="24" width="158" height="94" rx="10" />
				<text x="16" y="44" class="title">The records</text>
				<g class="chip">
					<rect x="12" y="54" width="142" height="26" rx="6" />
					<text x="20" y="71" class="chip-text">A’s source is U</text>
					<text x="146" y="71" class="tag">R1.2</text>
				</g>
				<g class="chip" class:lit={started(2)}>
					<rect x="12" y="86" width="142" height="26" rx="6" />
					<text x="20" y="103" class="chip-text">“different names”</text>
					<text x="146" y="103" class="tag">R2.2</text>
				</g>
			</g>

			<!-- The draft. -->
			<g class="node" class:active={started(1)}>
				<rect x="198" y="24" width="158" height="94" rx="10" />
				<text x="210" y="44" class="title">The draft</text>
				{#if started(1)}
					<g class="chip ok">
						<rect x="206" y="54" width="142" height="26" rx="6" />
						<text x="214" y="71" class="chip-text">A = U</text>
						<text x="340" y="71" class="tag">R1.2</text>
					</g>
					<g class="chip" class:risk={invented} class:gone={started(4)}>
						<rect x="206" y="86" width="142" height="26" rx="6" />
						<text x="214" y="103" class="chip-text">B = V</text>
						<text x="340" y="103" class="tag">R2.2</text>
						{#if started(4)}<path d="M212 99 H342" class="strike" />{/if}
					</g>
				{:else}
					<text x="210" y="74" class="sub">facts, line IDs and a verdict</text>
				{/if}
			</g>

			<!-- Routes between them. -->
			<path
				bind:this={paths.extract}
				d="M166 67 H194"
				class="edge muted"
				marker-end="url(#pipe-arrow-muted)"
				class:on={started(1)}
			/>
			<path
				bind:this={paths.cite}
				d="M202 99 H166"
				class="edge risk dashed"
				marker-end="url(#pipe-arrow-risk)"
				class:on={started(2) && !started(4)}
			/>
			<text x="184" y="134" class="note" class:on={step === 2}>cites</text>

			<!-- The audit verdict on that one line. -->
			<text x="277" y="134" class="note risk-text" class:on={started(4)}>unsupported by R2.2</text>

			<path
				bind:this={paths.toChecker}
				d="M277 118 V140 H180 V150"
				class="edge muted"
				marker-end="url(#pipe-arrow-muted)"
				class:on={started(3)}
				class:dim={started(4)}
			/>

			<!-- The checker. -->
			<g class="node" class:active={started(3)}>
				<rect x="100" y="154" width="160" height="46" rx="10" />
				<text x="112" y="175" class="title">Checker</text>
				<text x="112" y="191" class="sub">enumeration, then Z3</text>
			</g>

			<path
				bind:this={paths.toVerdict}
				d="M180 200 V212"
				class="edge muted"
				marker-end="url(#pipe-arrow-muted)"
				class:on={started(3)}
			/>

			<!-- The verdict it returns. -->
			<g class="verdict" class:on={verdict !== ''} class:ok={certified} class:open={reached(5)}>
				<rect x="124" y="216" width="112" height="28" rx="14" />
				<text x="180" y="235" class="verdict-text">{verdict || '…'}</text>
			</g>

			<!-- What the records still allow. -->
			<text x="180" y="266" class="caption">What the records still allow</text>
			<g class="world" class:out={certified}>
				<rect x="14" y="274" width="156" height="56" rx="10" />
				<text x="26" y="295" class="world-title">B’s source: U</text>
				<text x="26" y="313" class="world-sub">losing U takes both</text>
				{#if certified}<path d="M22 282 L162 322" class="rule-out" />{/if}
			</g>
			<g class="world">
				<rect x="190" y="274" width="156" height="56" rx="10" />
				<text x="202" y="295" class="world-title">B’s source: V</text>
				<text x="202" y="313" class="world-sub">one route survives</text>
			</g>

			{#if token}
				<circle cx={token.x} cy={token.y} r="5.5" class="token {token.tone}" />
			{/if}
		</svg>
	</div>

	<div class="side">
		<div class="bar">
			<p class="count">Step {step + 1} of {steps.length}</p>
			<button
				type="button"
				class="play"
				onclick={toggle}
				aria-label={playing ? 'Pause the animation' : 'Play the animation'}
			>
				{#if playing}
					<svg viewBox="0 0 16 16" aria-hidden="true"
						><rect x="3.5" y="2.5" width="3" height="11" rx="1" /><rect
							x="9.5"
							y="2.5"
							width="3"
							height="11"
							rx="1"
						/></svg
					>
					Pause
				{:else}
					<svg viewBox="0 0 16 16" aria-hidden="true"
						><path
							d="M4.5 2.8v10.4a.6.6 0 0 0 .9.5l8.2-5.2a.6.6 0 0 0 0-1L5.4 2.3a.6.6 0 0 0-.9.5z"
						/></svg
					>
					Play
				{/if}
			</button>
		</div>
		<ol class="steps">
			{#each steps as s, i (s.title)}
				<li>
					<button
						type="button"
						class:current={i === step}
						aria-current={i === step ? 'step' : undefined}
						onclick={() => pick(i)}
					>
						<span class="num" aria-hidden="true">{i + 1}</span>
						<span class="min-w-0">
							<span class="block text-sm font-semibold text-ink">{s.title}</span>
							<span class="mt-0.5 block text-[13px] leading-snug text-ink-muted">{s.text}</span>
						</span>
					</button>
				</li>
			{/each}
		</ol>
	</div>
</div>

<style>
	.pipe {
		--viz-ok: #00785a;
		--viz-risk: #eb6834;
		display: grid;
		gap: 1.25rem;
	}

	:global(.dark) .pipe {
		--viz-ok: #3aa880;
		--viz-risk: #d95926;
	}

	.stage {
		display: grid;
		place-items: center;
	}

	svg {
		width: 100%;
		max-width: 27rem;
		height: auto;
		overflow: visible;
		font-family: var(--font-sans);
	}

	.node rect {
		fill: var(--surface-2);
		stroke: var(--line);
		stroke-width: 1.5;
		transition:
			stroke 0.35s ease,
			fill 0.35s ease;
	}

	.node.active > rect:first-child {
		stroke: var(--ink-muted);
	}

	.title {
		font-size: 13px;
		font-weight: 600;
		fill: var(--ink);
	}

	.sub {
		font-size: 11.5px;
		fill: var(--ink-muted);
	}

	.chip rect {
		fill: var(--surface);
		stroke: var(--line);
		stroke-width: 1;
		transition:
			stroke 0.35s ease,
			opacity 0.35s ease;
	}

	.chip.lit rect {
		stroke: var(--line-strong);
	}

	.chip.ok rect {
		stroke: color-mix(in oklab, var(--viz-ok) 45%, var(--line));
	}

	.chip.risk rect {
		stroke: var(--viz-risk);
	}

	.chip.gone {
		opacity: 0.45;
	}

	.chip-text {
		font-size: 11px;
		fill: var(--ink);
	}

	.tag {
		font-size: 9.5px;
		font-weight: 600;
		text-anchor: end;
		fill: var(--ink-muted);
		font-family: var(--font-mono);
	}

	.strike {
		stroke: var(--ink-muted);
		stroke-width: 1.2;
	}

	.edge {
		fill: none;
		stroke-width: 2;
		stroke-linejoin: round;
		opacity: 0;
		transition: opacity 0.45s ease;
	}

	.edge.on {
		opacity: 1;
	}

	.edge.on.dim {
		opacity: 0.35;
	}

	.edge.dashed {
		stroke-dasharray: 5 4;
	}

	.edge.muted {
		stroke: var(--ink-muted);
	}

	.edge.risk {
		stroke: var(--viz-risk);
	}

	.head.muted {
		fill: var(--ink-muted);
	}

	.head.risk {
		fill: var(--viz-risk);
	}

	.note {
		font-size: 10.5px;
		font-weight: 600;
		text-anchor: middle;
		fill: var(--ink-muted);
		opacity: 0;
		transition: opacity 0.35s ease;
	}

	.note.on {
		opacity: 1;
	}

	.risk-text {
		fill: var(--viz-risk);
	}

	.verdict {
		opacity: 0;
		transition: opacity 0.4s ease;
	}

	.verdict.on {
		opacity: 1;
	}

	.verdict rect {
		fill: var(--surface-2);
		stroke: var(--line-strong);
		stroke-width: 1.5;
		transition:
			fill 0.4s ease,
			stroke 0.4s ease;
	}

	.verdict.ok rect {
		fill: color-mix(in oklab, var(--viz-risk) 14%, var(--surface));
		stroke: var(--viz-risk);
	}

	.verdict.open rect {
		fill: color-mix(in oklab, var(--viz-ok) 14%, var(--surface));
		stroke: var(--viz-ok);
	}

	.verdict-text {
		font-size: 13px;
		font-weight: 600;
		text-anchor: middle;
		fill: var(--ink);
	}

	.caption {
		font-size: 10.5px;
		font-weight: 600;
		text-anchor: middle;
		fill: var(--ink-muted);
	}

	.world rect {
		fill: var(--surface-2);
		stroke: var(--line);
		stroke-width: 1.5;
		transition: opacity 0.4s ease;
	}

	.world.out {
		opacity: 0.4;
	}

	.world-title {
		font-size: 12px;
		font-weight: 600;
		fill: var(--ink);
	}

	.world-sub {
		font-size: 11px;
		fill: var(--ink-muted);
	}

	.rule-out {
		stroke: var(--ink-muted);
		stroke-width: 1.4;
	}

	.token {
		stroke: var(--surface);
		stroke-width: 2;
	}

	.token.muted {
		fill: var(--ink);
	}

	.token.risk {
		fill: var(--viz-risk);
	}

	.bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 0.625rem;
	}

	.count {
		font-size: 0.8125rem;
		color: var(--ink-muted);
		font-variant-numeric: tabular-nums;
	}

	.play {
		display: inline-flex;
		align-items: center;
		gap: 0.375rem;
		border: 1px solid var(--line-strong);
		border-radius: 999px;
		padding: 0.25rem 0.75rem;
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--ink);
		transition: border-color 0.2s ease;
	}

	.play:hover {
		border-color: var(--accent);
	}

	.play svg {
		width: 0.8125rem;
		height: 0.8125rem;
		fill: currentColor;
	}

	.steps {
		display: grid;
		gap: 0.25rem;
	}

	.steps button {
		display: flex;
		gap: 0.75rem;
		width: 100%;
		border-radius: 0.75rem;
		padding: 0.5rem 0.625rem;
		text-align: left;
		opacity: 0.6;
		transition:
			background-color 0.3s ease,
			opacity 0.3s ease;
	}

	.steps button:hover {
		opacity: 1;
	}

	.steps button.current {
		background: var(--surface-2);
		opacity: 1;
	}

	.num {
		display: inline-grid;
		flex-shrink: 0;
		place-items: center;
		width: 1.375rem;
		height: 1.375rem;
		margin-top: 0.0625rem;
		border-radius: 999px;
		background: var(--surface-3);
		color: var(--ink-muted);
		font-size: 0.75rem;
		font-weight: 600;
		transition:
			background-color 0.3s ease,
			color 0.3s ease;
	}

	.current .num {
		background: var(--accent-soft);
		color: var(--accent);
	}

	@media (min-width: 64rem) {
		.pipe {
			grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
			align-items: center;
			gap: 1.75rem;
		}
	}
</style>
