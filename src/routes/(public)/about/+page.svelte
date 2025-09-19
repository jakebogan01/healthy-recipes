<script>
	import FAQ from '$lib/components/FAQ.svelte';
	import { faqItems } from '$lib/utils/constants.js';
	import aboutHero from '$lib/assets/images/about-hero.jpg';
</script>

<section id="hero" class="preset-px mx-auto max-w-314 pt-12 pb-16 md:pt-16 md:pb-20 lg:flex lg:items-center lg:gap-x-16 lg:pt-20 lg:pb-24" aria-labelledby="hero-heading">
	<div class="lg:flex-auto">
		<span class="preset-5 rounded-md bg-orange-500 px-1.5 py-0.5">Our mission</span>
		<h1 id="hero-heading" class="preset-2 my-6">Help more people cook nourishing meals, more often.</h1>
		<p class="preset-6">Healthy Recipe Finder was created to prove that healthy eating can be convenient, affordable, and genuinely delicious.</p>
		<p class="preset-6 mt-4">We showcase quick, whole-food dishes that anyone can master—no fancy equipment, no ultra-processed shortcuts—just honest ingredients and straightforward steps.</p>
	</div>
	<div class="mt-10 md:mt-16 lg:mt-0 lg:shrink-0 lg:grow">
		<img
			src={aboutHero}
			alt="Woman preparing food on cutting board"
			width="618"
			height="600"
			class="mx-auto w-full max-w-full rounded-xl object-cover md:h-170 lg:h-auto"
			decoding="async"
			fetchpriority="high"
			loading="eager"
			sizes="100vw"
		/>
	</div>
</section>

<FAQ faqItems={faqItems.batch1} title="Why we exist" id="faq-1" />

<FAQ faqItems={faqItems.batch2} title="Our food philosophy" id="faq-2" />
