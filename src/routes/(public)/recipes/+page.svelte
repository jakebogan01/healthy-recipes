<script>
	import Card from '$lib/components/Card.svelte';
	import { invalidateAll } from '$app/navigation';
	import Filters from '$lib/components/Filters.svelte';

	let { data } = $props();
	let posts = $derived(data?.posts);
	let prepTime = $state(null),
		cookTime = $state(null);

	const values = [0, 5, 10, 15, 20];
</script>

<section id="hero" class="preset-px mx-auto max-w-314 py-12 md:pt-16 md:pb-12 lg:pt-20 lg:pb-16 lg:text-center" aria-labelledby="hero-heading">
	<h1 id="hero-heading" class="preset-2 mb-6">Explore our simple, healthy recipes</h1>
	<p class="preset-6 lg:mx-auto lg:max-w-181">
		Discover eight quick, whole-food dishes that fit real-life schedules and taste amazing. Use the search bar to find a recipe by name or ingredient, or simply scroll the list and let something
		delicious catch your eye.
	</p>
</section>

<Filters {prepTime} {cookTime} {values} />

<section id="recipes" class="preset-px mx-auto mt-6 max-w-314" aria-labelledby="recipes-heading">
	<h2 id="recipes-heading" class="sr-only">Recipes</h2>
	<div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
		{#each posts?.items as post, i (i)}
			<Card {post} />
		{/each}
	</div>
</section>
