<script lang="ts">
	import Card from '$lib/components/Card.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<div class="max-w-7xl mx-auto mt-12">
	<h1 class="mb-12 text-(--aqua) font-bold text-2xl"># Blog Posts</h1>
	<div class="grid grid-cols-1 md:grid-cols-2 gap-8">
		{#each data.blogPosts || [] as post (post._id)}
			<Card data={post} />
		{/each}
	</div>
</div>
