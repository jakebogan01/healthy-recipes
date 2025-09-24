<script>
	import { page } from '$app/state';
	import { SIGNIN } from '$lib/utils/constants.js';
	import { Button } from '$lib/components/ui/button/index.js';
	import ChevronLeftIcon from '@lucide/svelte/icons/chevron-left';

	let { children } = $props();
</script>

<div class="flex min-h-full">
	<div class="flex flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:flex-none lg:px-20 xl:px-24">
		<div class="mx-auto w-full lg:w-120">
			<div>
				<Button href="/" variant="ghost" class="h-auto items-center gap-x-0 !p-0">
					<ChevronLeftIcon class="size-4" />
					<span class="preset-9">Home</span>
				</Button>
				<h2 class="preset-2 mt-2">
					{#if page.url.pathname.endsWith(SIGNIN)}
						Sign in to your account
					{:else}
						Create an account
					{/if}
				</h2>
			</div>
			<div class="mt-10">
				{@render children?.()}
			</div>
		</div>
	</div>
	<div class="relative hidden w-0 flex-1 bg-neutral-800 lg:block">
		<iframe
			src="https://my.spline.design/3dprojectionnoisedemoscopy-zuWBQWq584XyMXJkGS0fgreX-6A9/"
			title="Healthy Recipe Finder animation logo"
			frameborder="0"
			width="100%"
			height="100%"
			class="absolute inset-0 size-full object-cover"
			loading="eager"
		></iframe>
		<div class="absolute right-0 bottom-0 h-[15%] w-full bg-neutral-800"></div>
		<!--        <img-->
		<!--            src="https://www.shadcn-svelte.com/placeholder.svg"-->
		<!--            alt=""-->
		<!--            width="1200"-->
		<!--            height="1200"-->
		<!--            class="absolute inset-0 size-full object-cover brightness-[0.5] grayscale"-->
		<!--        />-->
	</div>
</div>
