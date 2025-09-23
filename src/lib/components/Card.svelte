<script>
	import { faker } from '@faker-js/faker';
	import { RECIPES } from '$lib/utils/constants.js';
	import * as Card from '$lib/components/ui/card/index.js';
	import QuickStats from '$lib/components/QuickStats.svelte';
	import { Button } from '$lib/components/ui/button/index.js';
</script>

<Card.Root>
	<Card.Header>
		<img
			src="https://picsum.photos/300"
			alt="Woman preparing food on cutting board"
			width="618"
			height="600"
			class="mx-auto h-75 w-full max-w-full rounded-xl object-cover sm:h-112 md:h-75"
			decoding="async"
			fetchpriority="high"
			loading="eager"
			sizes="100vw"
		/>
		<Card.Title>{faker.food.dish()}</Card.Title>
		<Card.Description>{faker.word.words({ count: { min: 12, max: 30 } })}</Card.Description>
	</Card.Header>
	<Card.Content>
		<QuickStats class="preset-9" iconSize="size-4" />
	</Card.Content>
	<Card.Footer>
		<Button href={RECIPES} class="h-auto w-full rounded-full py-3"><span class="preset-8 text-neutral-0">View Recipe</span></Button>
	</Card.Footer>
</Card.Root>
