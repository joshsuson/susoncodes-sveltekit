<script lang="ts">
	import Logo from '$lib/components/Logo.svelte';
	import Card from '$lib/components/Card.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<div class="max-w-7xl mx-auto mt-12">
	<div class="max-w-3xl mx-auto">
		<Logo letterColor="var(--orange)" shadowColor="var(--background3)" />
	</div>
	<h1 class="mb-24 mt-12 text-center text-(--aqua) font-bold text-2xl">
		# {data.homePage?.heading}
	</h1>
	<div>
		<h2 class="mb-6 text-(--purple)">My Recent Stuff</h2>
		<div class="grid grid-cols-1 md:grid-cols-2 gap-8">
			{#each data.allProjectsAndBlogs || [] as card (card._id)}
				<Card data={card} />
			{/each}
		</div>
	</div>
</div>
