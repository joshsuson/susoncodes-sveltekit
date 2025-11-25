import { createClient } from '@sanity/client';
import { env } from '$env/dynamic/public';

export const client = createClient({
	projectId: env.PUBLIC_SANITY_PROJECT_ID || '7flkyi0m',
	dataset: env.PUBLIC_SANITY_DATASET || 'production',
	apiVersion: '2025-05-31',
	useCdn: true
});

import imageUrlBuilder from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';

const builder = imageUrlBuilder(client);

export function urlFor(source: SanityImageSource) {
	return builder.image(source);
}
