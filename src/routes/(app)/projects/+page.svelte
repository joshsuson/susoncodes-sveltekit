<script lang="ts">
	import Card from '$lib/components/Card.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<div class="mx-auto mt-12 max-w-7xl">
	<h1 class="mb-12 text-2xl font-bold text-(--aqua)"># Projects</h1>
	{#if data.projects && data.projects.length > 0}
		<div class="grid grid-cols-1 gap-8 md:grid-cols-2">
			{#each data.projects as project (project._id)}
				<Card data={project} />
			{/each}
		</div>
	{:else}
		<p class="mt-8 text-center text-lg text-gray-400">Amazing projects coming soon!</p>
	{/if}
</div>
