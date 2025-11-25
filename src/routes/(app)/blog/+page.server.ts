import { client } from '$lib/sanity/client';
import { allBlogPostsQuery } from '$lib/sanity/queries';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const blogPosts = await client.fetch(allBlogPostsQuery);

	return {
		blogPosts
	};
};
