<script>
	import * as Select from '$lib/components/ui/select/index.js';

	let { time = $bindable(), values, label } = $props();
</script>

<Select.Root type="single" onValueChange={(value) => (time = value)}>
	<Select.Trigger class="w-full min-w-45">
		{time !== null ? `${time} minutes` : label}
	</Select.Trigger>
	<Select.Content>
		{#each values as value, i (i)}
			<Select.Item {value}>{value} minutes</Select.Item>
		{/each}
		<Select.Item value={null}>Clear</Select.Item>
	</Select.Content>
</Select.Root>
