<script>
	import '../../app.css';
	import { page } from '$app/state';
	import pb from '$lib/pocketbase.js';
	import logo from '$lib/assets/svg/logo.svg';
	import MenuIcon from '@lucide/svelte/icons/menu';
	import UserIcon from '@lucide/svelte/icons/user';
	import { USER } from '$lib/stores/user.svelte.js';
	import { logout } from '$lib/utils/logout.svelte.js';
	import LogOutIcon from '@lucide/svelte/icons/log-out';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Drawer from '$lib/components/ui/drawer/index.js';
	import LayoutDashboardIcon from '@lucide/svelte/icons/layout-dashboard';
	import { HOME, RECIPES, navItems, SIGNIN } from '$lib/utils/constants.js';

	USER.isAuthed = pb.authStore.isValid;

	let { children } = $props();
</script>

<header class="border-b border-neutral-200 px-4 py-5 md:px-8">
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
		<div class="flex items-center space-x-3">
			{#if USER.isAuthed}
				<Button type="button" onclick={logout} title="Sign-out" aria-label="Sign-out" variant="outline" class="hidden h-[51.98px] rounded-lg border-neutral-300 bg-transparent lg:flex">
					<span class="sr-only">Sign-out</span>
					<LogOutIcon class="size-6" />
				</Button>
				<Button href={SIGNIN} title="My dashboard" aria-label="My dashboard" variant="outline" class="hidden h-[51.98px] rounded-lg border-neutral-300 bg-transparent lg:flex">
					<span class="sr-only">Dashboard</span>
					<LayoutDashboardIcon class="size-6" />
					<span class="preset-5">Dashboard</span>
				</Button>
			{:else}
				<Button href={SIGNIN} title="Sign-in" aria-label="Sign-in" variant="outline" class="hidden h-[51.98px] rounded-lg border-neutral-300 bg-transparent lg:flex">
					<span class="sr-only">Sign-in</span>
					<UserIcon class="size-6" />
				</Button>
			{/if}
			<Button href={RECIPES} class="hidden h-auto rounded-lg py-3 lg:flex"><span class="preset-5 text-neutral-0">Browse recipes</span></Button>
		</div>
		<Drawer.Root>
			<Drawer.Trigger type="button" class="flex size-10 cursor-pointer items-center justify-center rounded-sm bg-neutral-200 text-neutral-900 sm:hover:bg-neutral-200 lg:hidden" aria-haspopup="menu">
				<MenuIcon class="size-6" aria-hidden="true" focusable="false" />
				<span class="sr-only">Menu</span>
			</Drawer.Trigger>
			<Drawer.Content>
				<Drawer.Header>
					{#each navItems as { label, href }, i (i)}
						<Drawer.Close class="mt-2">
							<Button {href} variant={href !== RECIPES ? 'outline' : 'default'} class="block h-auto rounded-lg py-3 text-xl font-bold">{href !== RECIPES ? label : 'Browse recipes'}</Button>
						</Drawer.Close>
					{/each}
					{#if USER.isAuthed}
						<Drawer.Close class="mt-2">
							<Button href={SIGNIN} variant="outline" aria-label="Dashboard" class="block h-auto rounded-lg py-3 text-center text-xl font-bold">Dashboard</Button>
						</Drawer.Close>
					{/if}
					<hr class="my-3 text-slate-400/60" />
					{#if USER.isAuthed}
						<Drawer.Close class="mt-2">
							<Button type="button" onclick={logout} title="Sign-out" aria-label="Sign-out" variant="outline" class="block h-auto w-full rounded-lg py-3 text-center text-xl font-bold">Sign-out</Button
							>
						</Drawer.Close>
					{:else}
						<Drawer.Close class="mt-2">
							<Button href={SIGNIN} variant="outline" aria-label="Sign-in" class="block h-auto rounded-lg py-3 text-center text-xl font-bold">Sign-in</Button>
						</Drawer.Close>
					{/if}
				</Drawer.Header>
			</Drawer.Content>
		</Drawer.Root>
	</nav>
</header>

<a href="#main" class="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-neutral-900 focus:px-4 focus:py-2 focus:text-neutral-0">Skip to content</a>

<main id="main" tabindex="-1" class="overflow-hidden">
	{@render children?.()}
</main>

<footer class="preset-px pt-8 pb-5 text-center md:py-10">
	<p class="preset-9">Made with ❤️ and 🥑</p>
</footer>
