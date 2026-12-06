<script>
	import { reviewers } from './data.js';
</script>

<div class="rev">
	<table>
		<caption class="sr-only">
			The same drafts from {reviewers.drafter}, reviewed by three different models
		</caption>
		<thead>
			<tr>
				<td></td>
				<th scope="col">Unsupported premises caught, of {reviewers.unlicensed}</th>
				<th scope="col" class="narrow">False assurances left</th>
				<th scope="col" class="narrow">Grounded, of 70</th>
			</tr>
		</thead>
		<tbody>
			{#each reviewers.rows as row (row.label)}
				<tr>
					<th scope="row" class:emphasis={row.emphasis}>{row.label}</th>
					<td>
						<span class="track">
							<span
								class="fill"
								class:emphasis={row.emphasis}
								style="width: {(100 * row.caught) / reviewers.unlicensed}%"
							></span>
						</span>
						<span class="num">{row.caught}</span>
					</td>
					<td class="narrow"><span class="num big">{row.falseAssurances}</span></td>
					<td class="narrow"><span class="num big">{row.grounded}</span></td>
				</tr>
			{/each}
		</tbody>
	</table>
</div>

<style>
	table {
		width: 100%;
		border-collapse: collapse;
	}

	thead th {
		padding-bottom: 0.625rem;
		font-size: 0.75rem;
		font-weight: 500;
		line-height: 1.25;
		color: var(--ink-muted);
		text-align: left;
		vertical-align: bottom;
	}

	thead th.narrow {
		text-align: center;
	}

	tbody th {
		width: 1%;
		padding: 0.3125rem 0.875rem 0.3125rem 0;
		font-size: 0.8125rem;
		font-weight: 500;
		line-height: 1.25;
		color: var(--ink);
		text-align: left;
		white-space: nowrap;
	}

	tbody th.emphasis {
		font-weight: 600;
	}

	td {
		padding: 0.3125rem 0.75rem 0.3125rem 0;
		white-space: nowrap;
	}

	td.narrow {
		padding-right: 0;
		text-align: center;
	}

	.track {
		display: inline-block;
		position: relative;
		width: clamp(3rem, 16vw, 7rem);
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
		background: color-mix(in oklab, var(--ink-muted) 45%, var(--surface));
	}

	.fill.emphasis {
		background: var(--accent);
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

	.num.big {
		margin-left: 0;
		font-size: 1rem;
	}

	@media (max-width: 34rem) {
		tbody th {
			max-width: 7rem;
			white-space: normal;
		}
	}
</style>
