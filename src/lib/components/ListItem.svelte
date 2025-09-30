<script>
	import rightArrow from '$lib/assets/svg/right-arrow.svg';

	let { items, showCopy = false, class: className } = $props();
</script>

{#each items as item, i (i)}
	<li>
		<span class="flex items-center space-x-5">
			<img src={rightArrow} alt="" role="presentation" aria-hidden="true" width="24" height="16" class="w-6" loading="lazy" />
			<span class={['preset-4', className]}>{item?.title || item}</span>
		</span>
		{#if showCopy}
			<p class="preset-6 mt-3 ml-10">{item?.copy}</p>
		{/if}
	</li>
{/each}
