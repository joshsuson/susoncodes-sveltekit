import { client } from '$lib/sanity/client';
import { homePageQuery, allBlogAndProjectsQuery } from '$lib/sanity/queries';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const [homePage, allProjectsAndBlogs] = await Promise.all([
		client.fetch(homePageQuery),
		client.fetch(allBlogAndProjectsQuery)
	]);

	return {
		homePage,
		allProjectsAndBlogs
	};
};
