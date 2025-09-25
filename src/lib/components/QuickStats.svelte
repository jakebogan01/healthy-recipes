<script>
	import UserIcon from '@lucide/svelte/icons/user';
	import TimerIcon from '@lucide/svelte/icons/timer';
	import ConciergeBellIcon from '@lucide/svelte/icons/concierge-bell';

	let { details, class: className, iconSize = 'size-5' } = $props();
</script>

<div class={['preset-7 flex flex-wrap gap-x-4 gap-y-2 text-neutral-900', className]}>
	<div class="flex items-center space-x-2">
		<UserIcon class={iconSize} />
		<span class="">Servings: {details?.servings || 0}</span>
	</div>
	<div class="flex items-center space-x-2">
		<TimerIcon class={iconSize} />
		<span class="">Prep: {details?.prep || 0} mins</span>
	</div>
	<div class="flex items-center space-x-2">
		<ConciergeBellIcon class={iconSize} />
		<span class="">Cook: {details?.cook || 0} mins</span>
	</div>
</div>
