<script>
	import Card from '$lib/components/Card.svelte';
	import Filter from '$lib/components/Filter.svelte';
	import SearchIcon from '@lucide/svelte/icons/search';
	import { Button } from '$lib/components/ui/button/index.js';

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

<section id="filters" class="preset-px mx-auto max-w-314 space-y-3 md:flex md:items-center md:justify-between md:space-y-0">
	<div class="space-y-3 md:flex md:items-center md:space-y-0 md:space-x-3 lg:space-x-4">
		<Filter bind:time={prepTime} {values} label="Max Prep Time" />
		<Filter bind:time={cookTime} {values} label="Max Cook Time" />
		{#if prepTime !== null || cookTime !== null}
			<Button
				type="button"
				onclick={() => (prepTime = cookTime = null)}
				aria-label="Clear filters"
				variant="outline"
				class="group hidden h-auto rounded-lg border-neutral-300 bg-transparent py-2 lg:flex"><span class="preset-7 text-neutral-900 sm:group-hover:text-neutral-800/80">Clear</span></Button
			>
		{/if}
	</div>
	<div class="md:min-w-80 md:pl-3 lg:pl-0">
		<label for="search" class="sr-only">Search</label>
		<div class="grid grid-cols-1">
			<input
				id="search"
				type="search"
				name="search"
				placeholder="Search by name or ingredient…"
				autocomplete="off"
				spellcheck="false"
				class="preset-7 col-start-1 row-start-1 block w-full rounded-lg border border-neutral-300 bg-transparent py-2 pr-3 pl-10 outline-none placeholder:text-neutral-900/80 focus:ring-0 focus:outline-none sm:pl-9"
			/>
			<SearchIcon class="pointer-events-none col-start-1 row-start-1 ml-3 size-5 self-center text-neutral-900" />
		</div>
	</div>
</section>

<section id="recipes" class="preset-px mx-auto mt-6 max-w-314" aria-labelledby="recipes-heading">
	<h2 id="recipes-heading" class="sr-only">Recipes</h2>
	<div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
		{#each Array(8) as _, i (i)}
			<Card />
		{/each}
	</div>
</section>
