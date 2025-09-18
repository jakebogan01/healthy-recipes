<script>
	import line from '$lib/assets/svg/line.svg';
	import { RECIPES } from '$lib/utils/constants.js';
	import homeHero from '$lib/assets/images/home-hero.jpg';
	import { Button } from '$lib/components/ui/button/index.js';
</script>

<section id="hero" class="preset-px relative space-y-6 pt-12 md:space-y-8 1xl:pt-20 1xl:text-center">
	<h1 class="preset-1">
		<span class="relative before:absolute before:bottom-4 before:-z-1 before:h-2/6 before:w-full before:rounded before:bg-orange-500/50 before:content-[''] md:before:h-2/6">Healthy</span> meals, zero fuss
	</h1>
	<p class="preset-6">Discover eight quick, whole-food recipes that you can cook tonight—no processed junk, no guesswork.</p>
	<Button href={RECIPES} class="h-auto rounded-lg py-3"><span class="preset-5 text-neutral-0">Start exploring</span></Button>
	<img
		src={homeHero}
		alt="Woman preparing food on cutting board"
		width="1192"
		height="530"
		class="w-full rounded-xl border-4 border-neutral-0 md:border-6 1xl:mx-auto 1xl:mt-8 1xl:max-w-301.5 1xl:border-8"
		loading="lazy"
	/>
	<img src={line} alt="" role="presentation" width="1192" height="530" class="absolute right-0 bottom-0 -z-1 w-full scale-110 lg:right-10 lg:-bottom-40 2xl:-bottom-80" loading="lazy" />
</section>
