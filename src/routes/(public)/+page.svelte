<script>
	import line from '$lib/assets/svg/line.svg';
	import homeHero from '$lib/assets/images/home-hero.jpg';
	import homeLife from '$lib/assets/images/home-life.jpg';
	import { Button } from '$lib/components/ui/button/index.js';
	import BannerFooter from '$lib/components/BannerFooter.svelte';
	import { benefitItems, RECIPES } from '$lib/utils/constants.js';
</script>

<section id="hero" class="preset-px relative space-y-6 pt-12 md:space-y-8 lg:pt-20 lg:text-center" aria-labelledby="hero-heading">
	<h1 id="hero-heading" class="preset-1">
		<span class="relative before:absolute before:bottom-4 before:-z-1 before:h-2/6 before:w-full before:rounded before:bg-orange-500/50 before:content-[''] md:before:h-2/6">Healthy</span> meals, zero fuss
	</h1>
	<p class="preset-6">Discover eight quick, whole-food recipes that you can cook tonight—no processed junk, no guesswork.</p>
	<Button href={RECIPES} class="h-auto rounded-lg py-3"><span class="preset-5 text-neutral-0">Start exploring</span></Button>
	<div>
		<img
			src={homeHero}
			alt="Woman preparing food on cutting board"
			width="1192"
			height="530"
			class="w-full rounded-xl border-4 border-neutral-0 md:border-6 lg:mx-auto lg:mt-8 lg:max-w-301.5 lg:border-8"
			decoding="async"
			fetchpriority="high"
			loading="eager"
			sizes="100vw"
		/>
		<img
			src={line}
			alt=""
			role="presentation"
			aria-hidden="true"
			width="1707"
			height="949"
			class="absolute right-0 bottom-0 -z-1 w-full scale-110 lg:right-0 lg:-bottom-40 xl:right-10 2xl:-bottom-80"
			loading="lazy"
		/>
	</div>
</section>

<section id="benefits" class="preset-px mx-auto max-w-314 pt-16 md:py-20 lg:py-24" aria-labelledby="benefits-heading">
	<h2 id="benefits-heading" class="preset-2 lg:text-center">What you'll get</h2>
	<div class="mt-8 md:mt-12">
		<dl class="grid grid-cols-1 gap-y-6 md:gap-y-8 lg:grid-cols-3 lg:gap-x-8">
			{#each benefitItems as { title, icon, copy }, i (i)}
				<div class="flex flex-col">
					<dt class="preset-3">
						<div class="mb-5 flex size-15 items-center justify-center">
							<img src={icon} alt="" role="presentation" aria-hidden="true" width="60" height="61" class="w-full" loading="lazy" />
						</div>
						{title}
					</dt>
					<dd class="mt-2 flex flex-auto flex-col">
						<p class="preset-6 flex-auto">{copy}</p>
					</dd>
				</div>
			{/each}
		</dl>
	</div>
</section>

<hr class="hidden text-neutral-200 md:block" />

<section id="advert" class="preset-px mx-auto max-w-314 pt-16 md:pt-20 lg:flex lg:items-center lg:gap-x-12 lg:pt-24" aria-labelledby="advert-heading">
	<div class="lg:flex-auto">
		<h3 id="advert-heading" class="preset-2">Built for real life</h3>
		<p class="preset-6 mt-5">
			Cooking shouldn’t be complicated. These recipes come in under <span
				class="preset-5 relative md:before:absolute md:before:bottom-1 md:before:-z-1 md:before:h-1/3 md:before:w-full md:before:rounded md:before:bg-orange-500 md:before:content-['']"
				>30 minutes</span
			> of active time, fit busy schedules, and taste good enough to repeat.
		</p>
		<p class="preset-6 mt-5">Whether you’re new to the kitchen or just need fresh ideas, we’ve got you covered.</p>
	</div>
	<div class="mt-8 md:mt-10 lg:mt-0 lg:shrink-0 lg:grow">
		<img
			src={homeLife}
			alt="Woman preparing food on cutting board"
			width="635"
			height="450"
			class="mx-auto h-60 w-full max-w-full rounded-xl object-cover md:h-124.5 lg:h-auto"
			decoding="async"
			fetchpriority="high"
			loading="eager"
			sizes="100vw"
		/>
	</div>
</section>

<BannerFooter />
