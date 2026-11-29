<script>
	import Icon from '../Icon.svelte';
	import { reveal } from '$lib/actions/reveal.js';
	import { competitiveProgramming, ielts } from '$data/skills.js';

	const MAX_BAND = 9;
	/** @param {number} value */
	const band = (value) => value.toFixed(1);

	const card = 'flex flex-col rounded-2xl border border-line bg-surface p-5 sm:p-6';
	const tile = 'flex flex-col rounded-xl bg-surface-2/70 p-3 sm:p-4';
	const value = 'text-[22px] leading-none font-semibold text-ink sm:text-[28px]';
</script>

{#snippet header(/** @type {string} */ id, /** @type {string} */ icon, /** @type {string} */ title, /** @type {string} */ summary)}
	<div class="mb-5 flex items-start gap-3">
		<span
			class="grid size-9 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent"
			aria-hidden="true"
		>
			<Icon name={icon} size={17} />
		</span>
		<div>
			<h4 {id} class="text-[15.5px] font-semibold">{title}</h4>
			<p class="mt-0.5 text-[13px] text-ink-subtle">{summary}</p>
		</div>
	</div>
{/snippet}

<div class="grid gap-4 lg:grid-cols-2">
	<section use:reveal aria-labelledby="score-programming" class={card}>
		{@render header(
			'score-programming',
			'terminal',
			'Competitive programming',
			'Algorithms and data structures, solved against the clock.'
		)}

		<dl class="grid grid-cols-3 gap-2 sm:gap-3">
			{#each competitiveProgramming.stats as stat (stat.label)}
				<div class={tile}>
					<dt class="order-2 mt-2 text-[12.5px] leading-snug text-ink-muted">{stat.label}</dt>
					<dd class="order-1 {value}">
						{#if stat.spoken}
							<span aria-hidden="true">{stat.value}</span><span class="sr-only">{stat.spoken}</span>
						{:else}
							{stat.value}
						{/if}
					</dd>
					<dd class="order-3 mt-0.5 text-[12px] leading-snug text-ink-subtle">{stat.source}</dd>
				</div>
			{/each}
		</dl>

		<div class="mt-auto flex flex-wrap gap-2 pt-5">
			{#each competitiveProgramming.links as link (link.href)}
				<a
					href={link.href}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex w-fit items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-[12.5px] font-medium text-ink-muted transition-colors hover:border-line-strong hover:text-ink"
				>
					<Icon name={link.icon} size={14} />
					{link.label}
				</a>
			{/each}
		</div>
	</section>

	<section use:reveal={{ delay: 50 }} aria-labelledby="score-english" class={card}>
		{@render header(
			'score-english',
			'languages',
			'English proficiency',
			`${ielts.test} with the ${ielts.provider}, taken ${ielts.taken}.`
		)}

		<div class="grid gap-5 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:items-center">
			<dl class={tile}>
				<dt class="order-2 mt-2 text-[12.5px] leading-snug text-ink-muted">Overall band</dt>
				<dd class="order-1 {value}">{band(ielts.overall)}</dd>
				<dd class="order-3 mt-0.5 text-[12px] leading-snug text-ink-subtle">CEFR {ielts.cefr}</dd>
			</dl>

			<div>
				<dl class="space-y-2.5">
					{#each ielts.sections as section (section.name)}
						<div class="grid grid-cols-[4.75rem_minmax(0,1fr)] items-center gap-3">
							<dt class="text-[13px] text-ink-muted">{section.name}</dt>
							<dd class="flex items-center gap-3">
								<span class="h-2 flex-1 rounded-full bg-accent-soft" aria-hidden="true">
									<span
										class="block h-full rounded-full bg-accent"
										style:width="{(section.band / MAX_BAND) * 100}%"
									></span>
								</span>
								<span class="w-7 text-right text-[13.5px] font-medium text-ink tabular-nums"
									>{band(section.band)}</span
								>
							</dd>
						</div>
					{/each}
				</dl>
				<p class="mt-3 text-[12px] text-ink-subtle">Each section is scored out of {MAX_BAND}.</p>
			</div>
		</div>
	</section>
</div>
