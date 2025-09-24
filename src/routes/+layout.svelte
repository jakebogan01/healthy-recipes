<script>
	import '../app.css';
	import { page } from '$app/state';
	import pb from '$lib/pocketbase.js';
	import { Toaster } from 'svelte-sonner';
	import Nav from '$lib/components/Nav.svelte';
	import favicon from '$lib/assets/favicon.svg';
	import { USER } from '$lib/stores/user.svelte.js';
	import { SIGNIN, SIGNUP } from '$lib/utils/constants.js';

	USER.isAuthed = pb.authStore.isValid;

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} type="image/svg+xml" />
</svelte:head>

{#if page.url.pathname !== SIGNIN && page.url.pathname !== SIGNUP}
	<Nav />

	<a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-neutral-900 focus:px-4 focus:py-2 focus:text-neutral-0">Skip to content</a>

	<main id="main" tabindex="-1" class="overflow-hidden">
		{@render children?.()}
	</main>

	<footer class="preset-px pt-8 pb-5 text-center md:py-10">
		<p class="preset-9">Made with ❤️ and 🥑</p>
	</footer>
{:else}
	{@render children?.()}
{/if}

<Toaster closeButton />
