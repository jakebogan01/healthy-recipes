<script>
	import FAQ from '$lib/components/FAQ.svelte';
	import { faqItems } from '$lib/utils/constants.js';
	import aboutHero from '$lib/assets/images/about-hero.jpg';
	import aboutBeyond from '$lib/assets/images/about-beyond.jpg';
	import BannerFooter from '$lib/components/BannerFooter.svelte';
	import sqiggle from '$lib/assets/svg/sqiggle.svg';
	import line from '$lib/assets/svg/line.svg';
</script>

<section id="hero" class="preset-px mx-auto max-w-314 pt-12 pb-16 md:pt-16 md:pb-20 lg:flex lg:items-center lg:gap-x-16 lg:pt-20 lg:pb-24" aria-labelledby="hero-heading">
	<div class="lg:flex-auto">
		<span class="preset-5 rounded-md bg-orange-500 px-1.5 py-0.5">Our mission</span>
		<h1 id="hero-heading" class="preset-2 my-6">Help more people cook nourishing meals, more often.</h1>
		<p class="preset-6">Healthy Recipe Finder was created to prove that healthy eating can be convenient, affordable, and genuinely delicious.</p>
		<p class="preset-6 mt-4">We showcase quick, whole-food dishes that anyone can master—no fancy equipment, no ultra-processed shortcuts—just honest ingredients and straightforward steps.</p>
	</div>
	<div class="relative mt-10 md:mt-16 lg:mt-0 lg:shrink-0 lg:grow">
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
		<img src={sqiggle} alt="" role="presentation" aria-hidden="true" width="201" height="144" class="absolute -right-20 bottom-30 hidden lg:block" loading="lazy" />
	</div>
</section>

<hr class="hidden text-neutral-200 md:block" />

<FAQ faqItems={faqItems.batch1} title="Why we exist" id="faq-1" />

<hr class="hidden text-neutral-200 md:block" />

<FAQ faqItems={faqItems.batch2} title="Our food philosophy" id="faq-2" />

<hr class="hidden text-neutral-200 md:block" />

<section id="advert" class="preset-px mx-auto max-w-314 pt-12 md:pt-20 xl:flex xl:items-center xl:gap-x-12 xl:pt-24" aria-labelledby="advert-heading">
	<div class="xl:flex-auto">
		<h3 id="advert-heading" class="preset-2">Beyond the plate</h3>
		<p class="preset-6 mt-5">We believe food is a catalyst for community and well-being. By sharing approachable recipes, we hope to:</p>
		<ul class="preset-6 mt-5 ml-5 list-disc" role="list">
			<li>Encourage family dinners and social cooking.</li>
			<li>Reduce reliance on single-use packaging and delivery waste.</li>
			<li>Spark curiosity about seasonal produce and local agriculture.</li>
		</ul>
	</div>
	<div class="mt-8 md:mt-10 xl:mt-0 xl:shrink-0 xl:grow">
		<img
			src={aboutBeyond}
			alt="Family holding food and smiling at the camera"
			width="744"
			height="400"
			class="mx-auto h-auto w-full max-w-full rounded-xl object-cover object-top md:h-94 lg:h-120 xl:h-auto"
			decoding="async"
			fetchpriority="high"
			loading="eager"
			sizes="100vw"
		/>
	</div>
</section>

<BannerFooter />
