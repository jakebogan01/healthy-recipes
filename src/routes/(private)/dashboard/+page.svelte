<script>
	import Card from '$lib/components/Card.svelte';
	import { invalidateAll } from '$app/navigation';
	import Filters from '$lib/components/Filters.svelte';
	import { Button } from '$lib/components/ui/button/index.js';

	let { data } = $props();
	let posts = $derived(data?.posts);
	let prepTime = $state(null),
		cookTime = $state(null);

	const values = [0, 5, 10, 15, 20];
</script>

<button onclick={async () => await invalidateAll()}>run</button>

<section id="hero" class="preset-px mx-auto max-w-314 py-12 md:pt-16 md:pb-12 lg:pt-20 lg:pb-16 lg:text-center" aria-labelledby="hero-heading">
	<h1 id="hero-heading" class="preset-2 mb-6">My healthy recipes</h1>
	<Button type="button" aria-label="Create recipe" title="Create recipe" class="inline-flex h-auto rounded-lg py-3"><span class="preset-5 text-neutral-0">Create recipe</span></Button>
</section>

{#if posts?.items?.length > 0}
	<Filters {prepTime} {cookTime} {values} />

	<section id="recipes" class="preset-px mx-auto mt-6 max-w-314" aria-labelledby="recipes-heading">
		<h2 id="recipes-heading" class="sr-only">Recipes</h2>
		<div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
			{#each posts?.items as post, i (i)}
				<Card {post} />
			{/each}
		</div>
	</section>
{/if}
