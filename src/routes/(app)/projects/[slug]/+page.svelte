<script lang="ts">
	import { formatDate } from '$lib/index';
	import { urlFor } from '$lib/sanity/client';
	import { marked } from 'marked';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<article class="mx-auto mt-12 max-w-4xl px-4">
	<header class="mb-8">
		<h1 class="mb-4 text-4xl font-bold text-(--aqua) md:text-5xl">{data.project.title}</h1>
		<div class="mb-6 flex flex-wrap items-center gap-4">
			{#if data.project.publishedAt}
				<time class="text-gray-400">{formatDate(data.project.publishedAt)}</time>
			{/if}
			{#if data.project.url}
				<a
					href={data.project.url}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-2 no-underline"
				>
					<button variant-="green">Visit Project →</button>
				</a>
			{/if}
		</div>
		{#if data.project.featuredImage}
			<img
				src={urlFor(data.project.featuredImage).width(1200).height(600).url()}
				alt={data.project.title}
				class="aspect-video h-auto w-full rounded-lg object-cover shadow-lg"
			/>
		{/if}
	</header>

	<div class="mb-8">
		<p class="text-lg text-gray-300">{data.project.description}</p>
	</div>

	{#if data.project.technologies && data.project.technologies.length > 0}
		<div class="mb-8">
			<h2 class="mb-4 text-2xl font-bold text-(--yellow)"># Technologies</h2>
			<div class="flex flex-wrap gap-4">
				{#each data.project.technologies as tech}
					{#if tech.url}
						<a
							href={tech.url}
							target="_blank"
							rel="noopener noreferrer"
							class="flex items-center gap-2 rounded-lg bg-(--background1) px-4 py-2 no-underline transition-colors hover:bg-(--background2)"
						>
							{#if tech.logo}
								<img
									src={urlFor(tech.logo).width(24).height(24).url()}
									alt={tech.name}
									class="h-6 w-6"
								/>
							{/if}
							<span>{tech.name}</span>
						</a>
					{:else}
						<div class="flex items-center gap-2 rounded-lg bg-(--background1) px-4 py-2">
							{#if tech.logo}
								<img
									src={urlFor(tech.logo).width(24).height(24).url()}
									alt={tech.name}
									class="h-6 w-6"
								/>
							{/if}
							<span>{tech.name}</span>
						</div>
					{/if}
				{/each}
			</div>
		</div>
	{/if}

	{#if data.project.content}
		<div class="prose prose-lg max-w-none prose-invert">
			{@html marked(data.project.content)}
		</div>
	{/if}
</article>
