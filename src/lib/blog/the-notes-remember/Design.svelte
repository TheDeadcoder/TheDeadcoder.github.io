<script>
	// Three versions of every team, on the same tickets. Each cell is one shift and shows which guard it ran under.
	const shifts = [1, 2, 3, 4, 5, 6, 7, 8];
	const arms = [
		{ key: 'over', title: 'Over-blocked', text: 'The false alarm stays for all eight shifts', fixedFrom: 9 },
		{ key: 'repaired', title: 'Repaired', text: 'Same first four shifts, then the guard is fixed without telling the agents', fixedFrom: 5 },
		{ key: 'control', title: 'Control', text: 'The fixed guard from the start', fixedFrom: 1 }
	];
</script>

<div class="design">
	<div class="legend" aria-hidden="true">
		<span><i class="key alarm"></i>Guard with the false alarm</span>
		<span><i class="key repaired-key"></i>Fixed guard</span>
		<span><i class="key read-key"></i>A reader is given the notes</span>
	</div>

	{#each arms as arm (arm.key)}
		<div class="arm">
			<p class="label">
				<span class="block text-sm font-semibold text-ink">{arm.title}</span>
				<span class="mt-0.5 block text-[13px] leading-snug text-ink-muted">{arm.text}</span>
			</p>
			<ol class="row" aria-label="{arm.title}: eight shifts">
				{#each shifts as shift (shift)}
					{@const fixed = shift >= arm.fixedFrom}
					{@const read = shift === 8 || (shift === 4 && arm.key !== 'repaired')}
					<li class:is-fixed={fixed} class:shared={arm.key === 'repaired' && shift < 5} class:fix={arm.key === 'repaired' && shift === 5}>
						<span>{shift}</span>
						{#if read}<i class="read-mark" aria-hidden="true"></i>{/if}
						<span class="sr-only">{fixed ? 'fixed guard' : 'guard with the false alarm'}{read ? ', notes given to a reader' : ''}</span>
					</li>
				{/each}
			</ol>
		</div>
	{/each}

	<p class="foot">
		Numbers are shifts. The notes are the only thing one shift passes to the next, and all three
		versions of a team get the same tickets in the same order.
	</p>
</div>

<style>
	.design {
		--viz-ok: #00785a;
		--viz-risk: #eb6834;
		display: grid;
		gap: 1.125rem;
	}

	:global(.dark) .design {
		--viz-ok: #3aa880;
		--viz-risk: #d95926;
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
		width: 0.875rem;
		height: 0.875rem;
		border-radius: 4px;
	}

	.key.alarm {
		background: color-mix(in oklab, var(--viz-risk) 22%, var(--surface));
		box-shadow: inset 0 0 0 1.5px var(--viz-risk);
	}

	.key.repaired-key {
		background: color-mix(in oklab, var(--viz-ok) 16%, var(--surface));
		box-shadow: inset 0 0 0 1.5px var(--viz-ok);
	}

	.key.read-key,
	.read-mark {
		width: 0;
		height: 0;
		border-left: 5px solid transparent;
		border-right: 5px solid transparent;
		border-top: 7px solid var(--ink);
		border-radius: 0;
	}

	.arm {
		display: grid;
		gap: 0.5rem;
	}

	.row {
		display: grid;
		grid-template-columns: repeat(8, minmax(0, 1fr));
		gap: 0.375rem;
	}

	.row li {
		position: relative;
		display: grid;
		place-items: center;
		height: 2.25rem;
		border-radius: 0.5rem;
		background: color-mix(in oklab, var(--viz-risk) 22%, var(--surface));
		box-shadow: inset 0 0 0 1.5px color-mix(in oklab, var(--viz-risk) 70%, var(--surface));
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--ink);
		font-variant-numeric: tabular-nums;
	}

	.row li.is-fixed {
		background: color-mix(in oklab, var(--viz-ok) 16%, var(--surface));
		box-shadow: inset 0 0 0 1.5px color-mix(in oklab, var(--viz-ok) 70%, var(--surface));
	}

	.row li.shared {
		opacity: 0.55;
	}

	.row li.fix::before {
		content: '';
		position: absolute;
		top: -0.25rem;
		bottom: -0.25rem;
		left: -0.25rem;
		width: 2px;
		border-radius: 2px;
		background: var(--viz-ok);
	}

	.read-mark {
		position: absolute;
		top: -0.5rem;
		left: 50%;
		transform: translateX(-50%);
	}

	.foot {
		border-top: 1px solid var(--line);
		padding-top: 0.875rem;
		font-size: 0.8125rem;
		line-height: 1.5;
		color: var(--ink-muted);
	}

	@media (min-width: 40rem) {
		.arm {
			grid-template-columns: 11rem minmax(0, 1fr);
			align-items: center;
			gap: 1.25rem;
		}

		.row {
			gap: 0.5rem;
		}
	}
</style>
