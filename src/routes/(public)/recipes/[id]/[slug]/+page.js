export const ssr = false;

import pb from '$lib/pocketbase.js';

export async function load({ url }) {
	const slug_id = url.pathname.split('/')[2];
	const slug = url.pathname.split('/')[3];

	try {
		const recordResult = await pb.collection('posts').getFirstListItem(`slug_id="${slug_id}"&&slug="${slug}"`, {
			fields: 'collectionId, id, image, title, description, details, content'
		});

		recordResult.image_url = recordResult.image ? pb.files.getURL(recordResult, recordResult.image, { thumb: '600x600' }) : null;

		if ('collectionId' in recordResult) delete recordResult.collectionId;
		if ('id' in recordResult) delete recordResult.id;

		const recordResults = await pb.collection('posts').getList(1, 3, {
			filter: `slug_id!="${slug_id}"&&slug!="${slug}"`,
			fields: 'collectionId, id, slug_id, slug, image, title, description, details'
		});

		recordResults.items.forEach((post) => {
			post.image_url = post.image ? pb.files.getURL(post, post.image, { thumb: '600x600' }) : null;
		});

		recordResults.items.forEach((post) => {
			if ('collectionId' in post) delete post.collectionId;
			if ('id' in post) delete post.id;
		});

		return {
			post: recordResult || {},
			posts: recordResults?.items || []
		};
	} catch (error) {
		console.dir(error?.message, { depth: null });
	}
	return { post: {}, posts: [] };
}
