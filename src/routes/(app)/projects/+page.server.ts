import { client } from '$lib/sanity/client';
import { allProjectsQuery } from '$lib/sanity/queries';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	const projects = await client.fetch(allProjectsQuery);

	return {
		projects
	};
};
