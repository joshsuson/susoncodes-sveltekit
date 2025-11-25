<script lang="ts">
	import type { Slug } from '$lib/sanity/sanity.types';

	interface CardData {
		_type: string;
		_updatedAt: string;
		title?: string | null;
		excerpt?: string | null;
		description?: string | null;
		slug?: Slug | null;
	}

	interface Props {
		data: CardData;
	}

	let { data }: Props = $props();

	const isBlog = $derived(data._type === 'blog');

	function formatDate(dateString: string) {
		const date = new Date(dateString);
		const month = String(date.getMonth() + 1).padStart(2, '0');
		const day = String(date.getDate()).padStart(2, '0');
		const year = date.getFullYear();
		return `${month}/${day}/${year}`;
	}
</script>

<div box-="round" shear-="top" class="max-w-2xl flex flex-col h-full">
	<div class="flex items-center justify-between">
		<span is-="badge" variant-={isBlog ? 'red' : 'blue'} class="ml-2">
			{isBlog ? 'Blog' : 'Project'}
		</span>
		<span class="bg-(--background0) mr-2 px-2">
			{formatDate(data._updatedAt)}
		</span>
	</div>
	<div class="p-4 flex-1">
		<h2 class="text-lg font-bold mb-2 text-(--yellow)">
			# {data.title}
		</h2>
		<p>{isBlog ? data.excerpt : data.description}</p>
	</div>
	<div class="flex items-center justify-end-safe pr-4 pb-4">
		{#if data.slug?.current}
			<a href="/{isBlog ? 'blog' : 'projects'}/{data.slug.current}" class="no-underline">
				<button variant-="green">
					{isBlog ? 'Read Post >' : 'Check Out Project >'}
				</button>
			</a>
		{:else}
			<button variant-="green">
				{isBlog ? 'Read Post >' : 'Check Out Project >'}
			</button>
		{/if}
	</div>
</div>
