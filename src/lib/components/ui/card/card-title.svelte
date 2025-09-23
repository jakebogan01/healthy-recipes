<script>
	import { cn } from '$lib/utils.js';

	let { ref = $bindable(null), class: className, children, ...restProps } = $props();
</script>

<div bind:this={ref} data-slot="card-title" class={cn('preset-5 mt-2', className)} {...restProps}>
	{@render children?.()}
</div>
