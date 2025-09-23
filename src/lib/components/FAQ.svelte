<script>
	import ListItem from '$lib/components/ListItem.svelte';

	let { faqItems, title, id } = $props();
</script>

<section {id} class="preset-px mx-auto max-w-314 py-12 md:py-20 lg:flex lg:items-center lg:gap-x-16 lg:py-24" aria-labelledby="{id}-heading">
	<h2 id="{id}-heading" class="preset-2 w-full lg:max-w-93">{title}</h2>
	<ul class="mt-10 space-y-6 md:mt-16 md:space-y-8 lg:mt-0">
		<ListItem items={faqItems} showCopy={true} />
	</ul>
</section>
