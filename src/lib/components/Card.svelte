<script>
	import { page } from '$app/state';
	import * as Card from '$lib/components/ui/card/index.js';
	import QuickStats from '$lib/components/QuickStats.svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import { RECIPES, DASHBOARD } from '$lib/utils/constants.js';

	let { post } = $props();
</script>

<Card.Root>
	<Card.Header>
		<img
			src={post?.image_url || 'https://www.shadcn-svelte.com/placeholder.svg'}
			alt={post?.title}
			width="600"
			height="600"
			class="mx-auto h-75 w-full max-w-full rounded-xl object-cover sm:h-112 md:h-75"
			decoding="async"
			fetchpriority="high"
			loading="eager"
			sizes="100vw"
		/>
		<Card.Title class="truncate">{post?.title}</Card.Title>
		<Card.Description>{post?.description}</Card.Description>
	</Card.Header>
	<Card.Content>
		<QuickStats class="preset-9" iconSize="size-4" details={post?.details} />
	</Card.Content>
	<Card.Footer>
		{#if page.url.pathname === DASHBOARD}
			<Button type="button" aria-label="View" class="h-auto w-full rounded-full py-3"><span class="preset-8 text-neutral-0">View Recipe</span></Button>
		{:else}
			<Button href={`${RECIPES}/${post?.slug_id}/${post?.slug}`} class="h-auto w-full rounded-full py-3"><span class="preset-8 text-neutral-0">View Recipe</span></Button>
		{/if}
	</Card.Footer>
</Card.Root>
