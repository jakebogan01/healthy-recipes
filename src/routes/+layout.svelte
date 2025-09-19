<script>
	import '../app.css';
	import { page } from '$app/state';
	import logo from '$lib/assets/svg/logo.svg';
	import favicon from '$lib/assets/favicon.svg';
	import MenuIcon from '@lucide/svelte/icons/menu';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Drawer from '$lib/components/ui/drawer/index.js';
	import { HOME, RECIPES, navItems } from '$lib/utils/constants.js';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} type="image/svg+xml" />
</svelte:head>

<header class="border-b border-neutral-200 px-4 py-5 md:px-8" role="banner">
	<nav class="mx-auto flex max-w-330 items-center justify-between" aria-label="Primary">
		<a href={HOME} aria-label="Home">
			<img src={logo} alt="Healthy Recipe Finder logo" width="260" height="40" decoding="async" fetchpriority="high" class="w-full max-w-52 md:max-w-65" />
		</a>
		<ul class="hidden space-x-10 text-lg font-semibold text-neutral-900 lg:flex">
			{#each navItems as { label, href }, i (i)}
				<li
					class="relative before:absolute before:bottom-0 before:h-[0.1875rem] before:w-full before:rounded-[0.625rem] before:transition-colors before:content-[''] hover:before:bg-orange-500 {page.url
						.pathname === href
						? 'before:bg-orange-500'
						: 'before:bg-transparent'}"
				>
					<a {href} aria-label={label} class="preset-7">{label}</a>
				</li>
			{/each}
		</ul>
		<Button href={RECIPES} class="hidden h-auto rounded-lg py-3 lg:flex"><span class="preset-5 text-neutral-0">Browse recipes</span></Button>
		<Drawer.Root>
			<Drawer.Trigger type="button" class="flex size-10 cursor-pointer items-center justify-center rounded-sm bg-neutral-200 text-neutral-900 sm:hover:bg-neutral-200 lg:hidden" aria-haspopup="menu">
				<MenuIcon class="size-6" aria-hidden="true" focusable="false" />
				<span class="sr-only">Menu</span>
			</Drawer.Trigger>
			<Drawer.Content>
				<Drawer.Header class="space-y-2">
					{#each navItems as { label, href }, i (i)}
						<Drawer.Close>
							<Button {href} variant={href !== RECIPES ? 'outline' : 'default'} class="block h-auto rounded-lg py-3 text-xl font-bold">{href !== RECIPES ? label : 'Browse recipes'}</Button>
						</Drawer.Close>
					{/each}
				</Drawer.Header>
			</Drawer.Content>
		</Drawer.Root>
	</nav>
</header>

<a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-neutral-900 focus:px-4 focus:py-2 focus:text-neutral-0">Skip to content</a>

<main id="main" tabindex="-1" role="main" class="overflow-hidden">
	{@render children?.()}
</main>

<footer class="preset-px pt-8 pb-5 text-center md:py-10">
	<p class="preset-9">Made with ❤️ and 🥑</p>
</footer>
