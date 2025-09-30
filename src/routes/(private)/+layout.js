export const ssr = false;

import pb from '$lib/pocketbase.js';
import { redirect } from '@sveltejs/kit';
import { DASHBOARD } from '$lib/utils/constants.js';

export async function load({ url }) {
	if (!pb.authStore.isValid && url.pathname === DASHBOARD) {
		console.log('redirecting to dashboard');
		redirect(303, '/');
	}
	console.log(url.searchParams.get('search'));
	console.log('ran');

	try {
		const recordResult = await pb.collection('posts').getList(1, 10, {
			filter: `user = "${pb?.authStore?.record?.id}"`,
			fields: 'collectionId, id, image, title, description, details'
		});

		recordResult.items.forEach((post) => {
			post.image_url = post.image ? pb.files.getURL(post, post.image, { thumb: '600x600' }) : null;
		});

		recordResult.items.forEach((post) => {
			if ('collectionId' in post) delete post.collectionId;
			if ('id' in post) delete post.id;
		});

		return {
			posts: recordResult || {}
		};
	} catch (error) {
		console.dir(error?.message, { depth: null });
	}
	return { posts: {} };
}
