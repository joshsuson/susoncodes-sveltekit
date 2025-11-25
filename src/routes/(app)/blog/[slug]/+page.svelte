<script lang="ts">
	import { formatDate } from '$lib/index';
	import { urlFor } from '$lib/sanity/client';
	import { marked } from 'marked';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<article class="mx-auto mt-12 max-w-4xl px-4">
	<header class="mb-8">
		<h1 class="mb-4 text-4xl font-bold text-(--aqua) md:text-5xl">{data.post.title}</h1>
		<div class="mb-6 flex flex-wrap items-center gap-4">
			<a href="/blog" class="inline-flex items-center gap-2 no-underline">
				<button variant-="green">← Back to Posts</button>
			</a>
			{#if data.post._createdAt}
				<time class="text-gray-400">{formatDate(data.post._createdAt)}</time>
			{/if}
		</div>
		{#if data.post.featuredImage}
			<img
				src={urlFor(data.post.featuredImage).width(1200).height(600).url()}
				alt={data.post.title}
				class="aspect-video h-auto w-full rounded-lg object-cover shadow-lg"
			/>
		{/if}
	</header>

	{#if data.post.content}
		<div class="prose prose-lg max-w-none prose-invert">
			{@html marked(data.post.content)}
		</div>
	{/if}
</article>
