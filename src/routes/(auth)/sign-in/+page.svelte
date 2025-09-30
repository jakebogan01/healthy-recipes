<script>
	import pb from '$lib/pocketbase.js';
	import { toast } from 'svelte-sonner';
	import { goto } from '$app/navigation';
	import { zod } from 'sveltekit-superforms/adapters';
	import { emailSchema } from '$lib/schemas/email.js';
	import AuthForm from '$lib/components/AuthForm.svelte';
	import { DASHBOARD, SIGNUP } from '$lib/utils/constants.js';
	import { passwordSchema } from '$lib/schemas/password.js';
	import { superForm, defaults } from 'sveltekit-superforms';

	const formSchema = emailSchema.merge(passwordSchema);
	let btnDisabled = $state(false);

	const form = superForm(
		defaults(
			{
				email: '',
				password: ''
			},
			zod(formSchema)
		),
		{
			SPA: true,
			validators: zod(formSchema),
			resetForm: false,
			onUpdate: async ({ form }) => {
				if (form.valid) {
					try {
						btnDisabled = true;
						await pb.collection('users').authWithPassword(form.data.email, form.data.password);
						await goto(DASHBOARD);
						toast.success('Successfully signed in!');
					} catch (error) {
						btnDisabled = false;
						console.dir(error?.response, { depth: null });
						toast.error(error?.message);
					}
				}
			}
		}
	);

	const { form: formData, enhance } = form;
</script>

<AuthForm {form} {formData} {enhance} pageType={SIGNUP} {btnDisabled} useStrongPwd={false} />
