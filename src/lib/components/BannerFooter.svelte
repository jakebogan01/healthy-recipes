<script>
	import fork from '$lib/assets/svg/fork.svg';
	import knife from '$lib/assets/svg/knife.svg';
	import { RECIPES } from '$lib/utils/constants.js';
	import { Button } from '$lib/components/ui/button/index.js';
</script>

<section id="banner" class="preset-px mx-auto max-w-314 pt-16 md:pt-20 xl:pt-24" aria-labelledby="banner-heading">
	<div class="relative isolate overflow-hidden rounded-xl bg-neutral-200 px-4 py-12 text-center md:py-20 xl:py-24">
		<h2 class="preset-2">Ready to cook smarter?</h2>
		<p class="preset-6 mt-4">Hit the button, pick a recipe, and get dinner on the table—fast.</p>
		<Button href={RECIPES} class="mt-8 h-auto rounded-lg py-3 md:mt-10"><span class="preset-5 text-neutral-0">Browse recipes</span></Button>
		<img
			src={fork}
			alt=""
			role="presentation"
			aria-hidden="true"
			width="315"
			height="391"
			class="absolute -bottom-6 -left-8 -z-1 hidden w-45 md:block 1xl:-bottom-12 1xl:-left-24 1xl:w-[19.6875rem]"
			loading="lazy"
		/>
		<img
			src={knife}
			alt=""
			role="presentation"
			aria-hidden="true"
			width="315"
			height="391"
			class="absolute -top-12 -right-2 -z-1 hidden w-43 md:block 1xl:top-1/2 1xl:-right-14 1xl:w-[19.6875rem] 1xl:-translate-y-1/2"
			loading="lazy"
		/>
	</div>
</section>
