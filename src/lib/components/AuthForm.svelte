<script>
	import * as Password from '$lib/components/ui/password';
	import Loader2Icon from '@lucide/svelte/icons/loader-2';
	import * as Form from '$lib/components/ui/form/index.js';
	import { Input } from '$lib/components/ui/input/index.js';

	let { children, form, formData, enhance, pageType, btnDisabled, useStrongPwd = true } = $props();
</script>

<form class="space-y-6" use:enhance>
	<Form.Field {form} name="email">
		<Form.Control>
			{#snippet children({ props })}
				<Form.Label><span class="preset-8">Email</span></Form.Label>
				<Input
					type="email"
					{...props}
					bind:value={$formData.email}
					inputmode="email"
					spellcheck="false"
					autocapitalize="none"
					autoComplete="email"
					minlength="1"
					maxlength="254"
					aria-label="Email address"
					required
				/>
			{/snippet}
		</Form.Control>
		<Form.FieldErrors />
	</Form.Field>
	<div>
		<Form.Field {form} name="password">
			<Form.Control>
				{#snippet children({ props })}
					<Form.Label><span class="preset-8">Password</span></Form.Label>
					<Password.Root>
						<Password.Input
							type="password"
							{...props}
							bind:value={$formData.password}
							inputmode="text"
							spellcheck="false"
							autocapitalize="none"
							autoComplete="current-password"
							minlength="8"
							maxlength="71"
							aria-label="Password"
							required
						>
							<Password.ToggleVisibility class="cursor-pointer" />
						</Password.Input>
						{#if useStrongPwd}
							<Password.Strength class="" />
						{/if}
					</Password.Root>
				{/snippet}
			</Form.Control>
			<Form.FieldErrors />
		</Form.Field>
		{@render children?.()}
	</div>
	<Form.Button disabled={btnDisabled} class="!h-auto w-full">
		{#if btnDisabled}
			<Loader2Icon class="size-7 animate-spin" />
		{:else}
			<span class="preset-6 text-neutral-0">Submit</span>
		{/if}
	</Form.Button>
	<div>
		<p class="preset-9 inline">
			Already a member? Sign in
			<a href={pageType} class="h-auto p-0 underline">here</a>
		</p>
	</div>
</form>
