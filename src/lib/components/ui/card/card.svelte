<script>
	import { cn } from '$lib/utils.js';

	let { ref = $bindable(null), class: className, children, ...restProps } = $props();
</script>

<div bind:this={ref} data-slot="card" class={cn('flex flex-col gap-2 rounded-xl border border-neutral-300 bg-card py-2 text-card-foreground shadow-sm', className)} {...restProps}>
	{@render children?.()}
</div>
