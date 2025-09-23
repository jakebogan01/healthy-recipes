<script>
	import { cn } from '$lib/utils.js';

	let { ref = $bindable(null), class: className, children, ...restProps } = $props();
</script>

<p bind:this={ref} data-slot="card-description" class={cn('preset-9 line-clamp-2 text-neutral-800', className)} {...restProps}>
	{@render children?.()}
</p>
