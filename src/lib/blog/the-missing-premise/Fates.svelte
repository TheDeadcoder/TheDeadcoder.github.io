<script>
	import { fates } from './data.js';

	// Each row splits the same 22 false assurances three ways, so the segments sum to 22.
	const segments = /** @type {const} */ ([
		{ key: 'grounded', label: 'Grounded correction', tone: 'ok' },
		{ key: 'changed', label: 'Changed, still not grounded', tone: 'mid' },
		{ key: 'standing', label: 'Still a false assurance', tone: 'risk' }
	]);

	const pct = (/** @type {number} */ value) => (value / fates.total) * 100;
</script>

<div class="fates">
	<div class="legend" aria-hidden="true">
		{#each segments as segment (segment.key)}
			<span class="key"><i class="swatch {segment.tone}"></i>{segment.label}</span>
		{/each}
	</div>

	<table>
		<thead>
			<tr>
				<th scope="col" class="sr-only">Review</th>
				<th scope="col" class="sr-only">What became of the 22 false assurances</th>
			</tr>
		</thead>
		<tbody>
			{#each fates.rows as row (row.label)}
				<tr>
					<th scope="row" class:emphasis={row.emphasis}>{row.label}</th>
					<td>
						<div class="stack">
							{#each segments as segment (segment.key)}
								{@const value = row[segment.key]}
								{#if value > 0}
									<span class="seg {segment.tone}" style="width: {pct(value)}%">
										<span class="num">{value}</span>
										<span class="sr-only">{segment.label}</span>
									</span>
								{/if}
							{/each}
						</div>
					</td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>

<style>
	.fates {
		--viz-ok: #00785a;
		--viz-risk: #eb6834;
	}

	:global(.dark) .fates {
		--viz-ok: #3aa880;
		--viz-risk: #d95926;
	}

	.legend {
		display: flex;
		flex-wrap: wrap;
		gap: 0.375rem 1.25rem;
		margin-bottom: 0.875rem;
		font-size: 0.8125rem;
		color: var(--ink-muted);
	}

	.key {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
	}

	.swatch {
		width: 0.75rem;
		height: 0.75rem;
		border-radius: 3px;
	}

	.swatch.ok,
	.seg.ok {
		background: var(--viz-ok);
	}

	.swatch.mid,
	.seg.mid {
		background: color-mix(in oklab, var(--ink-muted) 38%, var(--surface));
	}

	.swatch.risk,
	.seg.risk {
		background: var(--viz-risk);
	}

	table {
		width: 100%;
		border-collapse: collapse;
	}

	tbody th {
		width: 1%;
		padding: 0.3125rem 0.875rem 0.3125rem 0;
		font-size: 0.8125rem;
		font-weight: 500;
		line-height: 1.3;
		color: var(--ink);
		text-align: left;
		white-space: nowrap;
	}

	tbody th.emphasis {
		font-weight: 600;
	}

	td {
		padding: 0;
	}

	.stack {
		display: flex;
		gap: 2px;
		height: 2rem;
		align-items: center;
	}

	.seg {
		display: grid;
		place-items: center;
		height: 1.5rem;
		min-width: 1.25rem;
		border-radius: 4px;
	}

	.num {
		font-size: 0.75rem;
		font-weight: 600;
		color: #ffffff;
		font-variant-numeric: tabular-nums;
	}

	.seg.mid .num {
		color: var(--ink);
	}

	@media (max-width: 30rem) {
		tbody th {
			max-width: 7rem;
			white-space: normal;
		}
	}
</style>
