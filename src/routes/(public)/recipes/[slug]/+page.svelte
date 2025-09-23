<script>
	import { faker } from '@faker-js/faker';
	import Card from '$lib/components/Card.svelte';
	import { faqItems } from '$lib/utils/constants.js';
	import ListItem from '$lib/components/ListItem.svelte';
	import QuickStats from '$lib/components/QuickStats.svelte';
</script>

<section id="hero" class="preset-px mx-auto max-w-314 py-12 lg:grid lg:grid-cols-8 lg:grid-rows-1 lg:gap-x-10 lg:pb-16" aria-labelledby="hero-heading">
	<div class="lg:col-span-4 lg:row-end-1">
		<img
			src="https://picsum.photos/300"
			alt="Sample of 30 icons with friendly and fun details in outline, filled, and brand color styles."
			class="aspect-square w-full rounded-xl object-cover md:h-176 lg:h-auto"
		/>
	</div>

	<div class="mt-10 sm:mt-16 lg:col-span-4 lg:row-span-2 lg:row-end-2 lg:mt-0">
		<h1 id="hero-heading" class="preset-2">{faker.food.dish()}</h1>
		<h2 id="information-heading" class="sr-only">Created by: Marvin Gay</h2>
		<p class="preset-9 mt-1 mb-6">Created by: Marvin Gay</p>

		<p class="preset-6">{faker.word.words({ count: { min: 12, max: 30 } })}</p>

		<QuickStats class="mt-4" />

		<div class="mt-4">
			<h3 class="preset-4">Ingredients:</h3>
			<div class="mt-4">
				<ul role="list" class="space-y-2">
					<ListItem items={faqItems.batch2} class="preset-6" />
				</ul>
			</div>
		</div>

		<div class="mt-4">
			<h3 class="preset-4">Instructions:</h3>
			<div class="mt-4">
				<ul role="list" class="space-y-2">
					<ListItem items={faqItems.batch2} class="preset-6" />
				</ul>
			</div>
		</div>
	</div>
</section>

<hr class="text-neutral-200" />

<section id="more-recipes" class="preset-px mx-auto max-w-314 py-12 lg:pt-16 lg:pb-24" aria-labelledby="more-recipes-heading">
	<h4 id="more-recipes-heading" class="preset-3 mb-6">More recipes</h4>
	<div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
		{#each Array(3) as _, i (i)}
			<Card />
		{/each}
	</div>
</section>
