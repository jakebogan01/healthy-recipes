<script>
	import Filter from '$lib/components/Filter.svelte';
	import SearchIcon from '@lucide/svelte/icons/search';
	import { Button } from '$lib/components/ui/button/index.js';

	let { prepTime, cookTime, values, updateUrl = () => {} } = $props();
	let value = $state('');
</script>

<section id="filters" class="preset-px mx-auto max-w-314 space-y-3 md:flex md:items-center md:justify-between md:space-y-0">
	<div class="space-y-3 md:flex md:items-center md:space-y-0 md:space-x-3 lg:space-x-4">
		<Filter bind:time={prepTime} {values} label="Max Prep Time" handleUpdateUrl={() => updateUrl('preptime', prepTime)} />
		<Filter bind:time={cookTime} {values} label="Max Cook Time" handleUpdateUrl={() => updateUrl('cooktime', cookTime)} />
		{#if prepTime !== null || cookTime !== null}
			<Button
				type="button"
				onclick={() => {
					prepTime = cookTime = null;
					updateUrl('clear', null);
				}}
				aria-label="Clear filters"
				variant="outline"
				class="group hidden h-auto rounded-lg border-neutral-300 bg-transparent py-2 lg:flex"><span class="preset-7">Clear</span></Button
			>
		{/if}
	</div>
	<div class="md:min-w-80 md:pl-3 lg:pl-0">
		<label for="search" class="sr-only">Search</label>
		<div class="grid grid-cols-1">
			<input
				bind:value
				oninput={() => updateUrl('search', value)}
				id="search"
				type="search"
				name="search"
				placeholder="Search by name or ingredient…"
				autocomplete="off"
				spellcheck="false"
				class="preset-7 col-start-1 row-start-1 block w-full rounded-lg border border-neutral-300 bg-transparent py-2 pr-3 pl-10 outline-none placeholder:text-neutral-900/80 focus:ring-0 focus:outline-none sm:pl-9"
			/>
			<SearchIcon class="pointer-events-none col-start-1 row-start-1 ml-3 size-5 self-center text-neutral-900" />
		</div>
	</div>
</section>
