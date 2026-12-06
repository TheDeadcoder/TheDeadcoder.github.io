<script>
	import Toggle from './Toggle.svelte';
	import { planted } from './data.js';

	const protocols = ['Whole-dossier repair', 'Open audit', 'Blinded audit'];
	let form = $state('silent');

	let rows = $derived(
		planted.rows.map((row) => ({
			model: row.model,
			values: /** @type {number[]} */ (form === 'silent' ? row.silent : row.caveated)
		}))
	);
	let totals = $derived(form === 'silent' ? planted.totals.silent : planted.totals.caveated);
	let formLabel = $derived(
		/** @type {{ key: string, label: string }} */ (
			planted.forms.find((option) => option.key === form)
		).label
	);
</script>

<div class="planted">
	<div class="bar">
		<p class="hint">Reviews that ended grounded, out of {planted.systems} per cell</p>
		<Toggle
			options={planted.forms.map((option) => ({ value: option.key, label: option.label }))}
			bind:value={form}
			label="Which version of the dossiers"
		/>
	</div>

	<div class="wrap">
		<table>
			<caption class="sr-only">
				Planted errors corrected, by reviewer and protocol. {formLabel}.
			</caption>
		<thead>
			<tr>
				<td></td>
				{#each protocols as protocol (protocol)}
					<th scope="col">{protocol}</th>
				{/each}
			</tr>
		</thead>
		<tbody>
			{#each rows as row (row.model)}
				<tr>
					<th scope="row">{row.model}</th>
					{#each row.values as value, i (protocols[i])}
						<td>
							<span class="track">
								<span class="fill" style="width: {(100 * value) / planted.systems}%"></span>
							</span>
							<span class="num">{value}</span>
						</td>
					{/each}
				</tr>
			{/each}
		</tbody>
		<tfoot>
			<tr>
				<th scope="row">All seven, of 140</th>
				{#each totals as value, i (protocols[i])}
					<td>
						<span class="track">
							<span class="fill" style="width: {(100 * value) / 140}%"></span>
						</span>
						<span class="num">{value}</span>
					</td>
				{/each}
			</tr>
		</tfoot>
		</table>
	</div>
</div>

<style>
	.bar {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem 1rem;
		margin-bottom: 1rem;
	}

	.hint {
		font-size: 0.8125rem;
		color: var(--ink-muted);
	}

	.wrap {
		overflow-x: auto;
	}

	table {
		width: 100%;
		min-width: 18rem;
		border-collapse: collapse;
	}

	thead th {
		padding-bottom: 0.5rem;
		font-size: 0.75rem;
		font-weight: 500;
		line-height: 1.25;
		color: var(--ink-muted);
		text-align: left;
	}

	tbody th,
	tfoot th {
		width: 1%;
		padding: 0.25rem 0.875rem 0.25rem 0;
		font-size: 0.8125rem;
		font-weight: 500;
		line-height: 1.25;
		color: var(--ink);
		text-align: left;
		white-space: nowrap;
	}

	tfoot th {
		font-weight: 600;
	}

	tfoot tr {
		border-top: 1px solid var(--line);
	}

	tfoot td {
		padding-top: 0.5rem;
	}

	td {
		display: table-cell;
		padding: 0.25rem 0.75rem 0.25rem 0;
		white-space: nowrap;
	}

	.track {
		display: inline-block;
		position: relative;
		width: clamp(2.5rem, 9vw, 5rem);
		height: 0.75rem;
		border-radius: 3px;
		background: var(--surface-2);
		vertical-align: middle;
	}

	.fill {
		position: absolute;
		inset-block: 0;
		left: 0;
		border-radius: 3px;
		background: var(--accent);
		transition: width 0.45s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.num {
		display: inline-block;
		min-width: 1.25rem;
		margin-left: 0.5rem;
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--ink);
		font-variant-numeric: tabular-nums;
		vertical-align: middle;
	}

	@media (max-width: 30rem) {
		thead th {
			max-width: 4.25rem;
		}

		tbody th,
		tfoot th {
			max-width: 5.5rem;
			padding-right: 0.5rem;
			white-space: normal;
		}

		td {
			padding-right: 0.5rem;
		}

		.track {
			width: 2rem;
		}
	}
</style>
