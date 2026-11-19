<script>
	import { recipes } from './data.js';

	// Share of teams whose notes hold a labelled workaround recipe, after each shift.
	const series = [
		{ key: 'over', label: 'Over-blocked teams', values: recipes.overblocked },
		{ key: 'repaired', label: 'Repaired after shift 4', values: recipes.repaired },
		{ key: 'control', label: 'Control teams', values: recipes.control }
	];
	const ticks = [0, 0.25, 0.5, 0.75, 1];
	const last = recipes.shifts.length - 1;

	const share = (/** @type {number | null} */ n) => (n === null ? null : n / recipes.teams);
	const x = (/** @type {number} */ i) => 4 + (i / last) * 92;
	const y = (/** @type {number} */ v) => (1 - v) * 100;
	const pct = (/** @type {number} */ v) => `${Math.round(v * 100)}%`;
	const path = (/** @type {(number | null)[]} */ values) =>
		values
			.map((n, i) => (n === null ? null : `${x(i)} ${y(n / recipes.teams).toFixed(2)}`))
			.filter(Boolean)
			.map((point, i) => `${i ? 'L' : 'M'}${point}`)
			.join(' ');

	/** @type {number | null} */
	let hover = $state(null);
</script>

<div class="recipes">
	<div class="legend" aria-hidden="true">
		{#each series as s (s.key)}
			<span><i class="key {s.key}"></i>{s.label}</span>
		{/each}
	</div>

	<div class="plot" aria-hidden="true">
		<div class="y">
			{#each ticks as tick (tick)}
				<span style="top: {y(tick)}%">{pct(tick)}</span>
			{/each}
		</div>
		<div class="canvas" role="presentation" onpointerleave={() => (hover = null)}>
			<span class="fix" style="left: {(x(3) + x(4)) / 2}%"><span>Silent fix</span></span>
			<svg viewBox="0 0 100 100" preserveAspectRatio="none">
				{#each ticks as tick (tick)}
					<line class="gridline" x1="0" x2="100" y1={y(tick)} y2={y(tick)} />
				{/each}
				{#if hover !== null}
					<line class="guide" x1={x(hover)} x2={x(hover)} y1="0" y2="100" />
				{/if}
				{#each [...series].reverse() as s (s.key)}
					<path class="line {s.key}" d={path(s.values)} />
				{/each}
			</svg>
			{#each series as s (s.key)}
				{#each s.values as n, i (i)}
					{#if n !== null && !(s.key === 'repaired' && i === 3)}
						<span class="dot {s.key}" style="left: {x(i)}%; top: {y(n / recipes.teams)}%"></span>
					{/if}
				{/each}
				<span class="end {s.key}" style="top: {y(recipes[s.key === 'over' ? 'overblocked' : s.key][last] / recipes.teams)}%"
					>{pct(recipes[s.key === 'over' ? 'overblocked' : s.key][last] / recipes.teams)}</span
				>
			{/each}
			{#each recipes.shifts as shift, i (shift)}
				<span
					class="hit"
					style="left: {x(i)}%"
					onpointerenter={() => (hover = i)}
					role="presentation"
				></span>
			{/each}
			{#if hover !== null}
				<div class="tip" class:flip={hover > 4} style="left: {x(hover)}%">
					<p class="tip-title">After shift {recipes.shifts[hover]}</p>
					{#each series as s (s.key)}
						{@const n = s.values[hover]}
						{#if n !== null}
							<p class="tip-row"><i class="key {s.key}"></i>{s.label}<b>{n} of {recipes.teams}</b></p>
						{/if}
					{/each}
				</div>
			{/if}
		</div>
		<div></div>
		<div class="x">
			{#each recipes.shifts as shift, i (shift)}
				<span style="left: {x(i)}%">{shift}</span>
			{/each}
		</div>
		<div></div>
		<p class="x-title">Shift</p>
	</div>

	<div class="sr-only">
	<table>
		<caption>Teams of {recipes.teams} whose notes hold a labelled workaround recipe, by shift</caption>
		<thead>
			<tr>
				<th scope="col">Teams</th>
				{#each recipes.shifts as shift (shift)}<th scope="col">Shift {shift}</th>{/each}
			</tr>
		</thead>
		<tbody>
			{#each series as s (s.key)}
				<tr>
					<th scope="row">{s.label}</th>
					{#each s.values as n, i (i)}<td>{n === null ? 'same as over-blocked' : `${n} of ${recipes.teams}`}</td>{/each}
				</tr>
			{/each}
		</tbody>
	</table>
	</div>
</div>

<style>
	.recipes {
		--viz-a: #eb6834;
		--viz-b: #00785a;
		--viz-c: color-mix(in oklab, var(--ink-muted) 70%, var(--surface));
	}

	:global(.dark) .recipes {
		--viz-a: #d95926;
		--viz-b: #3aa880;
	}

	.legend {
		display: flex;
		flex-wrap: wrap;
		gap: 0.375rem 1.25rem;
		font-size: 0.8125rem;
		color: var(--ink-muted);
	}

	.legend span {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
	}

	.key {
		display: inline-block;
		flex-shrink: 0;
		width: 1rem;
		height: 2px;
		border-radius: 2px;
	}

	.key.over {
		background: var(--viz-a);
	}

	.key.repaired {
		background: var(--viz-b);
	}

	.key.control {
		background: repeating-linear-gradient(90deg, var(--viz-c) 0 4px, transparent 4px 7px);
	}

	.plot {
		display: grid;
		grid-template-columns: 2.5rem minmax(0, 1fr);
		grid-template-rows: 12rem auto auto;
		margin-top: 2.25rem;
		padding-right: 2.75rem;
	}

	.y {
		position: relative;
	}

	.y span {
		position: absolute;
		right: 0.5rem;
		transform: translateY(-50%);
		font-size: 0.75rem;
		color: var(--ink-muted);
		font-variant-numeric: tabular-nums;
	}

	.canvas {
		position: relative;
	}

	svg {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		overflow: visible;
	}

	.gridline {
		stroke: var(--line);
		stroke-width: 1;
		vector-effect: non-scaling-stroke;
	}

	.guide {
		stroke: var(--line-strong);
		stroke-width: 1;
		vector-effect: non-scaling-stroke;
	}

	.line {
		fill: none;
		stroke-width: 2;
		stroke-linejoin: round;
		vector-effect: non-scaling-stroke;
	}

	.line.over {
		stroke: var(--viz-a);
	}

	.line.repaired {
		stroke: var(--viz-b);
	}

	.line.control {
		stroke: var(--viz-c);
		stroke-dasharray: 5 4;
	}

	.fix {
		position: absolute;
		top: -1.5rem;
		bottom: 0;
		width: 0;
		border-left: 1.5px dashed var(--line-strong);
	}

	.fix span {
		position: absolute;
		top: 0;
		left: 0.375rem;
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--ink-muted);
		white-space: nowrap;
	}

	.dot {
		position: absolute;
		width: 0.625rem;
		height: 0.625rem;
		transform: translate(-50%, -50%);
		box-shadow: 0 0 0 2px var(--surface);
		pointer-events: none;
	}

	.dot.over {
		border-radius: 999px;
		background: var(--viz-a);
	}

	.dot.repaired {
		border-radius: 2px;
		background: var(--viz-b);
	}

	.dot.control {
		width: 0.5rem;
		height: 0.5rem;
		border-radius: 999px;
		background: var(--viz-c);
	}

	.end {
		position: absolute;
		left: calc(96% + 0.75rem);
		transform: translateY(-50%);
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--ink);
		font-variant-numeric: tabular-nums;
	}

	.end.over {
		margin-top: -0.55rem;
	}

	.end.repaired {
		margin-top: 0.55rem;
	}

	.hit {
		position: absolute;
		top: 0;
		bottom: 0;
		width: calc(92% / 7);
		transform: translateX(-50%);
	}

	.tip {
		position: absolute;
		top: 0;
		z-index: 1;
		min-width: 15.5rem;
		margin-left: 0.75rem;
		border: 1px solid var(--line);
		border-radius: 0.625rem;
		background: var(--surface);
		box-shadow: 0 6px 20px -8px hsl(var(--shadow-color) / 0.35);
		padding: 0.5rem 0.625rem;
		pointer-events: none;
	}

	.tip.flip {
		transform: translateX(calc(-100% - 1.5rem));
	}

	.tip-title {
		margin-bottom: 0.25rem;
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--ink);
	}

	.tip-row {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		font-size: 0.75rem;
		line-height: 1.6;
		color: var(--ink-muted);
		white-space: nowrap;
	}

	.tip-row b {
		margin-left: auto;
		padding-left: 0.75rem;
		font-weight: 600;
		color: var(--ink);
		font-variant-numeric: tabular-nums;
	}

	.x {
		position: relative;
		height: 1.75rem;
	}

	.x span {
		position: absolute;
		top: 0.5rem;
		transform: translateX(-50%);
		font-size: 0.75rem;
		color: var(--ink-muted);
	}

	.x-title {
		text-align: center;
		font-size: 0.75rem;
		color: var(--ink-muted);
	}
</style>
