<script>
	import Card from '$lib/components/Card.svelte';
	import { faqItems } from '$lib/utils/constants.js';
	import ListItem from '$lib/components/ListItem.svelte';
	import QuickStats from '$lib/components/QuickStats.svelte';

	let { data } = $props();
	let post = $derived(data?.post);
	let posts = $derived(data?.posts);
</script>

<section id="hero" class="preset-px mx-auto max-w-314 py-12 lg:grid lg:grid-cols-8 lg:grid-rows-1 lg:gap-x-10 lg:pb-16" aria-labelledby="hero-heading">
	<div class="lg:col-span-4 lg:row-end-1">
		<img src={post?.image_url || 'https://www.shadcn-svelte.com/placeholder.svg'} alt={post?.title} class="aspect-square w-full rounded-xl object-cover md:h-176 lg:h-auto" />
	</div>

	<div class="mt-10 sm:mt-16 lg:col-span-4 lg:row-span-2 lg:row-end-2 lg:mt-0">
		<h1 id="hero-heading" class="preset-2">{post?.title}</h1>
		<p class="preset-6 mt-6">{post?.description}</p>

		<QuickStats class="mt-4" details={post?.details} />

		<div class="mt-4">
			<h3 class="preset-4">Ingredients:</h3>
			<div class="mt-4">
				<ul role="list" class="space-y-2">
					<ListItem items={post?.content?.ingredients} class="preset-6" />
				</ul>
			</div>
		</div>

		<div class="mt-4">
			<h3 class="preset-4">Instructions:</h3>
			<div class="mt-4">
				<ul role="list" class="space-y-2">
					<ListItem items={post?.content?.instructions} class="preset-6" />
				</ul>
			</div>
		</div>
	</div>
</section>

{#if posts.length > 0}
	<hr class="text-neutral-200" />

	<section id="more-recipes" class="preset-px mx-auto max-w-314 py-12 lg:pt-16 lg:pb-24" aria-labelledby="more-recipes-heading">
		<h4 id="more-recipes-heading" class="preset-3 mb-6">More recipes</h4>
		<div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
			{#each posts as post, i (i)}
				<Card {post} />
			{/each}
		</div>
	</section>
{/if}
