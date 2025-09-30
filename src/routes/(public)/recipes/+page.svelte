<script>
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import pb from '$lib/pocketbase.js';
	import { debounce } from '$lib/utils/misc.js';
	import Card from '$lib/components/Card.svelte';
	import Filters from '$lib/components/Filters.svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';
	import ChevronRightIcon from '@lucide/svelte/icons/chevron-right';

	let posts = $state(null);
	let prepTime = $state(null),
		cookTime = $state(null),
		currentPage = $state(null);

	const values = [0, 5, 10, 15, 20];

	onMount(() => filterPosts());

	const updateUrl = debounce(async (name, value) => {
		if (name === 'clear' && value === null) {
			page.url.searchParams.delete('preptime');
			page.url.searchParams.delete('cooktime');
			page.url.searchParams.delete('search');
			history.pushState(null, '', page.url.toString());
			await filterPosts(1);
			return;
		}
		if (page.url.searchParams.has(name)) {
			if (!page.url.searchParams.has(name, value)) {
				page.url.searchParams.set(name, value);
			}
			if (value === null || value === '') {
				page.url.searchParams.delete(name, value);
			}
		} else {
			if (value === null) return;
			page.url.searchParams.append(name, value);
		}
		history.pushState(null, '', page.url.toString());
		await filterPosts(1);
	}, 500);

	const filterPosts = async (pageNum = 1) => {
		console.log(pageNum);
		const preptime = page.url.searchParams.get('preptime');
		const cooktime = page.url.searchParams.get('cooktime');
		const search = page.url.searchParams.get('search');

		const filters = [];

		if (preptime) filters.push(`details.prep <= ${preptime}`);
		if (cooktime) filters.push(`details.cook <= ${cooktime}`);
		if (search) filters.push(`title ~ "${search}"`);

		const filterString = filters.length ? filters.join(' && ') : undefined;

		try {
			const recordResult = await pb.collection('posts').getList(pageNum, 6, {
				filter: filterString,
				fields: 'collectionId, id, slug_id, slug, image, title, description, details'
			});

			recordResult.items.forEach((post) => {
				post.image_url = post.image ? pb.files.getURL(post, post.image, { thumb: '600x600' }) : null;
			});

			recordResult.items.forEach((post) => {
				if ('collectionId' in post) delete post.collectionId;
				if ('id' in post) delete post.id;
			});

			currentPage = recordResult;
			console.log(recordResult);
			posts = recordResult?.items || [];
		} catch (error) {
			console.dir(error?.message, { depth: null });
		}
	};
</script>

<section id="hero" class="preset-px mx-auto max-w-314 py-12 md:pt-16 md:pb-12 lg:pt-20 lg:pb-16 lg:text-center" aria-labelledby="hero-heading">
	<h1 id="hero-heading" class="preset-2 mb-6">Explore our simple, healthy recipes</h1>
	<p class="preset-6 lg:mx-auto lg:max-w-181">
		Discover eight quick, whole-food dishes that fit real-life schedules and taste amazing. Use the search bar to find a recipe by name or ingredient, or simply scroll the list and let something
		delicious catch your eye.
	</p>
</section>

<Filters {prepTime} {cookTime} {values} {updateUrl} />

<section id="recipes" class="preset-px mx-auto mt-6 max-w-314" aria-labelledby="recipes-heading">
	<h2 id="recipes-heading" class="sr-only">Recipes</h2>
	<div class="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
		{#each posts as post, i (i)}
			<Card {post} />
		{/each}
	</div>

	{#if currentPage?.totalPages > 1}
		<nav aria-label="Pagination" class="mt-3">
			<div class="flex justify-between">
				<Button type="button" aria-label="Previous page" onclick={() => filterPosts((currentPage.page -= 1))} variant="outline" class="size-11 cursor-pointer" disabled={currentPage?.page <= 1}>
					<ChevronLeftIcon class="size-6" />
				</Button>
				<Button
					type="button"
					aria-label="Next page"
					onclick={() => filterPosts((currentPage.page += 1))}
					variant="outline"
					class="size-11 cursor-pointer"
					disabled={currentPage?.page >= currentPage?.totalPages}
				>
					<ChevronRightIcon class="size-6" />
				</Button>
			</div>
		</nav>
	{/if}
</section>
