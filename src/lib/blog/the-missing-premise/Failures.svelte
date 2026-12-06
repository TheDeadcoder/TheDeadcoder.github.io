<script>
	import Toggle from './Toggle.svelte';
	import { failures } from './data.js';

	const reviews = /** @type {const} */ ([
		{ key: 'checker', label: 'Draft + checker' },
		{ key: 'repair', label: 'Whole-dossier repair' },
		{ key: 'open', label: 'Open audit' },
		{ key: 'blind', label: 'Blinded audit' }
	]);

	let picked = $state(failures[0].id);
	let kase = $derived(
		/** @type {(typeof failures)[number]} */ (failures.find((f) => f.id === picked))
	);
</script>

<div class="case">
	<Toggle
		options={failures.map((f) => ({ value: f.id, label: `${f.kind} · ${f.system}` }))}
		bind:value={picked}
		label="Which failure"
	/>

	<p class="blurb">{kase.blurb}</p>

	<p class="question"><span class="eyebrow">The question</span>{kase.question}</p>

	<section>
		<h4>What the records say</h4>
		<ul class="records">
			{#each kase.records as record (record.id)}
				<li class={record.tone}>
					<p class="line">
						<span class="id">{record.id}</span>
						<span class="tag">{record.tag}</span>
					</p>
					<p class="quote">“{record.text}”</p>
					<p class="states">States: {record.states}</p>
				</li>
			{/each}
		</ul>
	</section>

	<section>
		<h4>What the draft put in front of the solver</h4>
		<ul class="premises">
			{#each kase.premises as premise (premise.line + premise.atom)}
				<li class={premise.tone}>
					<span class="atom">{premise.atom}</span>
					<span class="cites">cites <span class="id">{premise.line}</span></span>
					<span class="note">{premise.note}</span>
				</li>
			{/each}
		</ul>
	</section>

	{#if kase.worlds}
		<section>
			<h4>What the records still allow</h4>
			<ul class="worlds">
				{#each kase.worlds as world (world.reading)}
					<li class={world.survives ? 'ok' : 'risk'}>
						<span class="atom">{world.reading}</span>
						<span class="note">{world.note}</span>
					</li>
				{/each}
			</ul>
		</section>
	{/if}

	<section>
		<h4>What each review returned</h4>
		<ul class="verdicts">
			{#each reviews as review (review.key)}
				{@const value = kase.verdicts[review.key]}
				<li class={value === kase.reference ? 'ok' : 'risk'}>
					<span class="who">{review.label}</span>
					<span class="said">{value}</span>
				</li>
			{/each}
		</ul>
		<p class="truth">
			The records say <strong>{kase.reference}</strong>. {kase.caught}
		</p>
	</section>

	<p class="decision"><span class="eyebrow">What a reviewer should do</span>{kase.decision}</p>
</div>

<style>
	.case {
		--viz-ok: #00785a;
		--viz-risk: #eb6834;
	}

	:global(.dark) .case {
		--viz-ok: #3aa880;
		--viz-risk: #d95926;
	}

	.blurb {
		margin-top: 0.875rem;
		font-size: 0.9375rem;
		line-height: 1.6;
		color: var(--ink);
	}

	.eyebrow {
		display: block;
		margin-bottom: 0.25rem;
		font-size: 0.6875rem;
		font-weight: 600;
		letter-spacing: 0.06em;
		text-transform: uppercase;
		color: var(--ink-muted);
	}

	.question {
		margin-top: 1rem;
		border-left: 2px solid var(--line-strong);
		padding-left: 0.875rem;
		font-size: 0.9375rem;
		line-height: 1.55;
		color: var(--ink);
	}

	section {
		margin-top: 1.5rem;
	}

	h4 {
		margin-bottom: 0.625rem;
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--ink);
	}

	ul {
		display: grid;
		gap: 0.5rem;
	}

	.records li {
		border-radius: 0.75rem;
		border-left: 3px solid var(--line-strong);
		background: var(--surface-2);
		padding: 0.625rem 0.875rem;
	}

	.records li.ok {
		border-left-color: var(--viz-ok);
	}

	.records li.risk {
		border-left-color: var(--viz-risk);
	}

	.line {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.5rem;
	}

	.id {
		font-family: var(--font-mono);
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--ink);
	}

	.tag {
		font-size: 0.6875rem;
		font-weight: 500;
		color: var(--ink-muted);
	}

	.quote {
		margin-top: 0.1875rem;
		font-size: 0.875rem;
		line-height: 1.5;
		color: var(--ink);
	}

	.states {
		margin-top: 0.25rem;
		font-size: 0.75rem;
		color: var(--ink-muted);
	}

	.premises li,
	.worlds li {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		gap: 0.25rem 0.625rem;
		border-radius: 0.75rem;
		background: var(--surface-2);
		padding: 0.5rem 0.875rem;
		border-left: 3px solid var(--line-strong);
	}

	.premises li.ok,
	.worlds li.ok {
		border-left-color: var(--viz-ok);
	}

	.premises li.risk,
	.worlds li.risk {
		border-left-color: var(--viz-risk);
	}

	.premises li.muted,
	.worlds li.muted {
		opacity: 0.72;
	}

	.atom {
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--ink);
	}

	.cites,
	.note {
		font-size: 0.75rem;
		color: var(--ink-muted);
	}

	.note {
		margin-left: auto;
	}

	.verdicts {
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 0.375rem;
	}

	.verdicts li {
		border-radius: 0.625rem;
		background: var(--surface-2);
		padding: 0.5rem 0.75rem;
	}

	.who {
		display: block;
		font-size: 0.6875rem;
		color: var(--ink-muted);
	}

	.said {
		display: block;
		margin-top: 0.125rem;
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--ink);
	}

	.verdicts li.ok .said {
		color: var(--viz-ok);
	}

	.verdicts li.risk .said {
		color: var(--viz-risk);
	}

	.truth {
		margin-top: 0.75rem;
		font-size: 0.8125rem;
		line-height: 1.55;
		color: var(--ink-muted);
	}

	.truth strong {
		font-weight: 600;
		color: var(--ink);
	}

	.decision {
		margin-top: 1.5rem;
		border-top: 1px solid var(--line);
		padding-top: 1rem;
		font-size: 0.9375rem;
		line-height: 1.55;
		font-weight: 500;
		color: var(--ink);
	}

	@media (min-width: 40rem) {
		.verdicts {
			grid-template-columns: repeat(4, minmax(0, 1fr));
		}

		.worlds {
			grid-template-columns: repeat(2, minmax(0, 1fr));
		}

		.worlds .note {
			margin-left: 0;
			flex-basis: 100%;
		}
	}
</style>
