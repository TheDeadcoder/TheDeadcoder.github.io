<script>
	import { fates } from './data.js';

	// The post's main result: of the 22 checked claims that rested on facts no record stated,
	// how many each review turned back into a grounded answer.
	const rows = fates.rows.map((row) => ({
		name: row.label,
		value: row.grounded,
		emphasis: Boolean(row.emphasis)
	}));
</script>

<div class="cover" aria-hidden="true">
	<p class="title">Of 22 checked claims that rested on nothing</p>
	<div class="rows">
		{#each rows as row (row.name)}
			<div class="row">
				<span class="name">{row.name}</span>
				<span class="track">
					<span
						class="bar"
						class:emphasis={row.emphasis}
						style="width: {Math.max((100 * row.value) / fates.total, 2)}%"
					></span>
					<span class="value">{row.value}</span>
				</span>
			</div>
		{/each}
	</div>
	<p class="foot">recovered as a grounded answer</p>
</div>

<style>
	.cover {
		display: flex;
		flex-direction: column;
		justify-content: center;
		width: 100%;
		height: 100%;
		padding: 7% 9%;
		container-type: size;
	}

	.title {
		margin-bottom: 5cqh;
		font-size: clamp(0.75rem, 6cqh, 1rem);
		font-weight: 600;
		color: var(--ink);
	}

	.rows {
		display: grid;
		gap: 3.5cqh;
	}

	.name {
		display: block;
		margin-bottom: 1.2cqh;
		font-size: clamp(0.625rem, 4.4cqh, 0.8125rem);
		font-weight: 500;
		color: var(--ink-muted);
	}

	.track {
		position: relative;
		display: flex;
		align-items: center;
		gap: 0.5rem;
		height: clamp(8px, 6cqh, 16px);
	}

	.bar {
		height: 100%;
		border-radius: 0 4px 4px 0;
		background: color-mix(in oklab, var(--ink-muted) 45%, var(--surface));
	}

	.bar.emphasis {
		background: var(--accent);
	}

	.value {
		font-size: clamp(0.6875rem, 5cqh, 1rem);
		font-weight: 600;
		color: var(--ink);
		font-variant-numeric: tabular-nums;
	}

	.foot {
		margin-top: 5cqh;
		font-size: clamp(0.5625rem, 4cqh, 0.75rem);
		color: var(--ink-muted);
	}
</style>
