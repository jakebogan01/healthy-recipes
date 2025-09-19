<script>
	import rightArrow from '$lib/assets/svg/right-arrow.svg';

	let { faqItems, title, id } = $props();
</script>

<section {id} class="preset-px mx-auto max-w-314 py-12 md:py-20 lg:flex lg:items-center lg:gap-x-16 lg:py-24" aria-labelledby="{id}-heading">
	<h2 id="{id}-heading" class="preset-2 w-full lg:max-w-93">{title}</h2>
	<ul class="mt-10 space-y-6 md:mt-16 md:space-y-8 lg:mt-0">
		{#each faqItems as { title, copy }, i (i)}
			<li>
				<span class="flex items-center space-x-5">
					<img src={rightArrow} alt="" role="presentation" aria-hidden="true" width="24" height="16" class="w-6" loading="lazy" />
					<span class="preset-4">{title}</span>
				</span>
				<p class="preset-6 mt-3 ml-10">{copy}</p>
			</li>
		{/each}
	</ul>
</section>
