<script>
	import { arms, grounded } from './data.js';

	const total = 70;
	const share = (/** @type {number} */ value) => (100 * value) / total;
	// Darker fills take the contrast colour; the switch point differs per theme so every
	// number keeps its contrast against the fill behind it.
	const tone = (/** @type {number} */ value) =>
		share(value) >= 76 ? 'strong' : share(value) >= 58 ? 'mid' : '';
</script>

<div class="wrap">
	<table>
		<caption class="sr-only">
			Grounded dossiers out of 70, by configuration and review protocol
		</caption>
		<thead>
			<tr>
				<td></td>
				{#each arms as arm (arm.key)}
					<th scope="col">{arm.label}</th>
				{/each}
			</tr>
		</thead>
		<tbody>
			{#each grounded as row (row.model)}
				<tr>
					<th scope="row">{row.model}</th>
					{#each arms as arm (arm.key)}
						{@const value = /** @type {number} */ (row[arm.key])}
						<td class={tone(value)} style="--fill: {5 + share(value) * 0.95}%">
							{value}<span class="sr-only"> of {total} grounded</span>
						</td>
					{/each}
				</tr>
			{/each}
		</tbody>
	</table>
</div>

<style>
	.wrap {
		overflow-x: auto;
	}

	table {
		width: 100%;
		min-width: 25rem;
		border-collapse: separate;
		border-spacing: 3px;
	}

	thead th {
		padding-bottom: 0.25rem;
		font-size: 0.75rem;
		font-weight: 500;
		line-height: 1.25;
		color: var(--ink-muted);
		vertical-align: bottom;
	}

	tbody th {
		width: 1%;
		padding-right: 0.5rem;
		font-size: 0.8125rem;
		font-weight: 500;
		line-height: 1.25;
		color: var(--ink);
		text-align: right;
		white-space: nowrap;
	}

	tbody td {
		height: 2.75rem;
		border-radius: 6px;
		background: color-mix(in oklab, var(--accent) var(--fill), var(--surface-2));
		color: var(--ink);
		font-size: 1.0625rem;
		font-weight: 600;
		font-variant-numeric: tabular-nums;
		text-align: center;
	}

	tbody td.strong {
		color: var(--accent-contrast);
	}

	:global(.dark) tbody td.mid {
		color: var(--accent-contrast);
	}
</style>
