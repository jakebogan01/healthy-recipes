<script>
	import '../app.css';
	import pb from '$lib/pocketbase.js';
	import favicon from '$lib/assets/favicon.svg';
	import { USER } from '$lib/stores/user.svelte.js';

	USER.isAuthed = pb.authStore.isValid;

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} type="image/svg+xml" />
</svelte:head>

{@render children?.()}
