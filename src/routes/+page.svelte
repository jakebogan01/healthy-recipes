<script>
	import { page } from '$app/state';
	import { navItems } from '$lib/data.js';
	import logo from '$lib/assets/svg/logo.svg';
	import MenuIcon from '@lucide/svelte/icons/menu';
	import { HOME, RECIPES } from '$lib/utils/constants';
	import { Button } from '$lib/components/ui/button/index.js';
</script>

<header class="border-b border-neutral-200 px-4 py-5 md:px-8" role="banner">
	<nav class="mx-auto flex max-w-330 items-center justify-between" aria-label="Primary">
		<a href={HOME} aria-label="Home">
			<img src={logo} alt="Healthy Recipe Finder logo" width="100" height="100" decoding="async" fetchpriority="high" class="w-full max-w-52 md:max-w-65" />
		</a>
		<ul class="hidden space-x-10 text-lg font-semibold text-neutral-900 1xl:flex">
			{#each navItems as { label, href }, i (i)}
				<li
					class="relative before:absolute before:bottom-0 before:h-[0.1875rem] before:w-full before:rounded-[0.625rem] before:transition-colors before:content-[''] hover:before:bg-orange-500 {page.url
						.pathname === href
						? 'before:bg-orange-500'
						: 'before:bg-transparent'}"
				>
					<a {href} aria-label={label}>{label}</a>
				</li>
			{/each}
		</ul>
		<Button href={RECIPES} class="hidden h-auto rounded-lg py-3 text-xl font-bold 1xl:flex" aria-haspopup="menu">Browse recipes</Button>
		<Button type="button" class="size-10 rounded-sm bg-neutral-200 text-neutral-900 1xl:hidden" aria-haspopup="menu">
			<MenuIcon class="size-6" aria-hidden="true" focusable="false" />
			<span class="sr-only">Menu</span>
		</Button>
	</nav>
</header>
