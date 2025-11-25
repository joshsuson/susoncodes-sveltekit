import { client } from '$lib/sanity/client';
import { blogPostQuery } from '$lib/sanity/queries';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const { slug } = params;
	const post = await client.fetch(blogPostQuery, { slug });

	if (!post) {
		error(404, 'Post not found');
	}

	return {
		post
	};
};
