import { client } from '$lib/sanity/client';
import { projectQuery } from '$lib/sanity/queries';
import { error } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ params }) => {
	const { slug } = params;
	const project = await client.fetch(projectQuery, { slug });

	if (!project) {
		error(404, 'Project not found');
	}

	return {
		project
	};
};
