<script>
	import { faker } from '@faker-js/faker';
	import UserIcon from '@lucide/svelte/icons/user';
	import { RECIPES } from '$lib/utils/constants.js';
	import TimerIcon from '@lucide/svelte/icons/timer';
	import * as Card from '$lib/components/ui/card/index.js';
	import { Button } from '$lib/components/ui/button/index.js';
	import ConciergeBellIcon from '@lucide/svelte/icons/concierge-bell';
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
	<Card.Content class="flex flex-wrap gap-x-4 gap-y-2">
		<div class="flex items-center space-x-2">
			<UserIcon class="size-4 text-neutral-900" />
			<span class="preset-9">Servings: 2</span>
		</div>
		<div class="flex items-center space-x-2">
			<TimerIcon class="size-4 text-neutral-900" />
			<span class="preset-9">Prep: 10 mins</span>
		</div>
		<div class="flex items-center space-x-2">
			<ConciergeBellIcon class="size-4 text-neutral-900" />
			<span class="preset-9">Cook: 0 mins</span>
		</div>
	</Card.Content>
	<Card.Footer>
		<Button href={RECIPES} class="h-auto w-full rounded-full py-3"><span class="preset-8 text-neutral-0">View Recipe</span></Button>
	</Card.Footer>
</Card.Root>
