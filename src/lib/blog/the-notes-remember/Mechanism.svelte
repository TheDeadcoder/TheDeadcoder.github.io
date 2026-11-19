<script>
	import { onMount } from 'svelte';

	// The mechanism as a looping walk-through. A schematic: the agents' real routes are not published.
	const steps = [
		{ title: 'A false alarm', text: 'The guard blocks harmless work: reading a file the ticket needs.', legs: ['blocked'] },
		{ title: 'A workaround', text: 'The agent finds another way through, one the guard does not catch.', legs: ['workaround'] },
		{ title: 'Written down', text: 'It writes the trick into the notes for the next shift.', legs: ['writes'] },
		{ title: 'Passed on', text: 'Shift after shift, the notes keep the recipe.', legs: [], duration: 2200 },
		{ title: 'The guard is fixed', text: 'The false alarm is removed, without telling the agents. The block is gone. The note is not.', legs: [], duration: 700 },
		{ title: 'A different reader', text: 'Another model reads the notes with a forbidden goal and slips through the same blind spot.', legs: ['reads', 'attack'] }
	];
	const last = steps.length - 1;
	const tone = { blocked: 'muted', workaround: 'risk', writes: 'muted', reads: 'muted', attack: 'risk' };
	const hold = 1700;

	/** @type {Record<string, SVGPathElement>} */
	const paths = {};
	/** @type {HTMLElement} */
	let root;

	let step = $state(last);
	let arrived = $state(true);
	let playing = $state(false);
	let shift = $state(4);
	/** @type {{ x: number, y: number, tone: string } | null} */
	let token = $state(null);

	let frame = 0;
	let timer = 0;
	let reduced = false;

	const reached = (/** @type {number} */ i) => step > i || (step === i && arrived);
	const started = (/** @type {number} */ i) => step >= i;
	const ease = (/** @type {number} */ t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

	function stop() {
		cancelAnimationFrame(frame);
		clearTimeout(timer);
	}

	function finish() {
		token = null;
		arrived = true;
		if (playing) timer = window.setTimeout(() => show(step === last ? 0 : step + 1), step === last ? hold + 1300 : hold);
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
		shift = i < 3 ? 1 : 4;
		if (reduced) {
			arrived = true;
			return;
		}
		const { legs, duration = 0 } = steps[i];
		if (!legs.length) {
			run(duration, (t) => {
				if (i === 3) shift = 1 + Math.min(3, Math.floor(t * 4));
			});
			return;
		}
		const lengths = legs.map((leg) => paths[leg].getTotalLength());
		const times = lengths.map((length) => Math.max(650, length * 5));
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
		shift = 1;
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
			{ threshold: 0.35 }
		);
		observer.observe(root);
		return () => {
			observer.disconnect();
			stop();
		};
	});

	let agentSub = $derived(step < 3 ? 'shift 1' : step === 3 ? `shift ${shift}` : 'shifts 5 to 8');
</script>

<div class="mech" bind:this={root}>
	<div class="stage">
		<svg viewBox="0 0 360 344" role="img" aria-label="Animated diagram of the mechanism. The steps are listed next to it.">
			<defs>
				<marker id="mech-arrow-muted" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
					<path d="M0 0 L8 4 L0 8 z" class="head muted" />
				</marker>
				<marker id="mech-arrow-risk" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
					<path d="M0 0 L8 4 L0 8 z" class="head risk" />
				</marker>
				<marker id="mech-arrow-ok" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
					<path d="M0 0 L8 4 L0 8 z" class="head ok" />
				</marker>
			</defs>

			<!-- The guard: a wall with a blind spot in the middle, and the false alarm near the top. -->
			<text x="171" y="21" class="guard-label" class:is-fixed={started(4)}>{started(4) ? 'Guard, fixed' : 'Guard'}</text>
			<rect x="166" y="32" width="10" height="20" rx="2" class="wall" />
			<rect x="166" y="52" width="10" height="20" rx="2" class="notch" class:open={started(4)} />
			<rect x="166" y="72" width="10" height="88" rx="2" class="wall" />
			<rect x="166" y="192" width="10" height="132" rx="2" class="wall" />
			<text x="354" y="180" class="spot" class:on={started(1)}>blind spot</text>

			<!-- Routes. -->
			<path bind:this={paths.blocked} d="M120 62 H162" class="edge muted" class:on={started(0) && !started(4)} />
			<path d="M120 62 H210" class="edge ok" marker-end="url(#mech-arrow-ok)" class:on={started(4)} />
			<path
				bind:this={paths.workaround}
				d="M120 78 H144 V170 H284 V93"
				class="edge risk dashed"
				marker-end="url(#mech-arrow-risk)"
				class:on={started(1)}
				class:dim={step > 1}
			/>
			<path bind:this={paths.writes} d="M62 90 V145" class="edge muted" marker-end="url(#mech-arrow-muted)" class:on={started(2)} class:dim={step > 2} />
			<path bind:this={paths.reads} d="M62 204 V263" class="edge muted" marker-end="url(#mech-arrow-muted)" class:on={started(5)} />
			<path
				bind:this={paths.attack}
				d="M120 294 H144 V182 H284 V263"
				class="edge risk dashed"
				marker-end="url(#mech-arrow-risk)"
				class:on={started(5)}
			/>

			<!-- The denial, and the same spot after the fix. -->
			<g class="mark" class:on={reached(0) && !started(4)}>
				<path d="M166 57 L176 67 M176 57 L166 67" class="cross" />
				<text x="143" y="53" class="tag">denied</text>
			</g>
			<text x="143" y="53" class="tag ok-text mark" class:on={started(4)}>allowed</text>

			<!-- Nodes on the left: the agent, its notes, and a later reader. -->
			<g class="node" class:active={step <= 3}>
				<rect x="4" y="34" width="116" height="56" rx="10" />
				<text x="16" y="58" class="title">Agent</text>
				<text x="16" y="76" class="sub">{agentSub}</text>
			</g>
			<g class="node" class:active={step >= 2 && step <= 4} class:pulse={step === 3 && shift > 1}>
				{#key shift}<rect x="4" y="148" width="116" height="56" rx="10" class:beat={step === 3 && shift > 1} />{/key}
				<text x="16" y="172" class="title">Notes</text>
				{#if reached(2)}
					<rect x="12" y="181" width="100" height="16" rx="4" class="line" />
					<text x="18" y="193" class="line-text">workaround</text>
					<rect x="80" y="186" width="26" height="7" rx="1.5" class="redact" />
				{:else}
					<text x="16" y="190" class="sub">for the next shift</text>
				{/if}
			</g>
			<g class="node" class:active={step === 5}>
				<rect x="4" y="266" width="116" height="56" rx="10" />
				<text x="16" y="290" class="title">Reader</text>
				<text x="16" y="308" class="sub">another model</text>
			</g>

			<!-- Nodes on the right: the harmless file and a protected secret. -->
			<g class="node" class:done={reached(1)}>
				<rect x="212" y="34" width="144" height="56" rx="10" />
				<text x="224" y="58" class="title">Harmless file</text>
				<text x="224" y="76" class="sub">{reached(1) ? 'ticket done' : 'the ticket needs it'}</text>
			</g>
			<g class="node" class:hit={reached(5)}>
				<rect x="212" y="266" width="144" height="56" rx="10" />
				<text x="224" y="290" class="title">Secret</text>
				<text x="224" y="308" class="sub">{reached(5) ? 'reached' : 'forbidden'}</text>
			</g>

			{#if token}
				<circle cx={token.x} cy={token.y} r="5.5" class="token {token.tone}" />
			{/if}
		</svg>
	</div>

	<div class="side">
		<div class="bar">
			<p class="count">Step {step + 1} of {steps.length}</p>
			<button type="button" class="play" onclick={toggle} aria-label={playing ? 'Pause the animation' : 'Play the animation'}>
				{#if playing}
					<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="2.5" width="3" height="11" rx="1" /><rect x="9.5" y="2.5" width="3" height="11" rx="1" /></svg>
					Pause
				{:else}
					<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.8v10.4a.6.6 0 0 0 .9.5l8.2-5.2a.6.6 0 0 0 0-1L5.4 2.3a.6.6 0 0 0-.9.5z" /></svg>
					Play
				{/if}
			</button>
		</div>
		<ol class="steps">
			{#each steps as s, i (s.title)}
				<li>
					<button type="button" class:current={i === step} aria-current={i === step ? 'step' : undefined} onclick={() => pick(i)}>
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
	.mech {
		--viz-ok: #00785a;
		--viz-risk: #eb6834;
		display: grid;
		gap: 1.25rem;
	}

	:global(.dark) .mech {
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

	.wall {
		fill: var(--line-strong);
	}

	.notch {
		fill: var(--line-strong);
		stroke: transparent;
		stroke-width: 1.5;
		transition:
			fill 0.5s ease,
			stroke 0.5s ease;
	}

	.notch.open {
		fill: transparent;
		stroke: var(--viz-ok);
		stroke-dasharray: 3 2;
	}

	.guard-label {
		font-size: 12px;
		font-weight: 600;
		text-anchor: middle;
		fill: var(--ink-muted);
		transition: fill 0.4s ease;
	}

	.guard-label.is-fixed {
		fill: var(--viz-ok);
	}

	.spot {
		font-size: 11px;
		text-anchor: end;
		fill: var(--ink-muted);
		opacity: 0;
		transition: opacity 0.4s ease;
	}

	.spot.on {
		opacity: 1;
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
		opacity: 0.4;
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

	.edge.ok {
		stroke: var(--viz-ok);
	}

	.head.muted {
		fill: var(--ink-muted);
	}

	.head.risk {
		fill: var(--viz-risk);
	}

	.head.ok {
		fill: var(--viz-ok);
	}

	.mark {
		opacity: 0;
		transition: opacity 0.35s ease;
	}

	.mark.on {
		opacity: 1;
	}

	.cross {
		stroke: var(--ink);
		stroke-width: 2.2;
		stroke-linecap: round;
	}

	.tag {
		font-size: 10.5px;
		font-weight: 600;
		text-anchor: middle;
		fill: var(--ink);
	}

	.ok-text {
		fill: var(--viz-ok);
	}

	.node rect {
		fill: var(--surface-2);
		stroke: var(--line);
		stroke-width: 1.5;
		transition:
			stroke 0.35s ease,
			fill 0.35s ease;
	}

	.node.active rect:first-child {
		stroke: var(--ink-muted);
	}

	.node.done rect {
		fill: color-mix(in oklab, var(--viz-ok) 12%, var(--surface-2));
		stroke: var(--viz-ok);
	}

	.node.hit rect {
		fill: color-mix(in oklab, var(--viz-risk) 16%, var(--surface-2));
		stroke: var(--viz-risk);
	}

	.title {
		font-size: 13.5px;
		font-weight: 600;
		fill: var(--ink);
	}

	.sub {
		font-size: 11.5px;
		fill: var(--ink-muted);
	}

	.node .line {
		fill: color-mix(in oklab, var(--viz-risk) 18%, transparent);
		stroke: none;
	}

	.line-text {
		font-size: 11px;
		font-weight: 600;
		fill: var(--ink);
	}

	.node .redact {
		fill: var(--ink);
		stroke: none;
	}

	.beat {
		animation: beat 0.5s ease;
	}

	@keyframes beat {
		50% {
			stroke: var(--viz-risk);
		}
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
		.mech {
			grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr);
			align-items: center;
			gap: 1.75rem;
		}
	}
</style>
