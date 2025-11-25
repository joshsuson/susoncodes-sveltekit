<script lang="ts">
	import '$lib/styles/webtui.css';
	import Header from '$lib/components/Header.svelte';
	import { Footer } from '$lib';
	import { page } from '$app/state';
	import '$lib/styles/webtui.css';

	let { children } = $props();

	const isHomepage = $derived(page.url.pathname === '/');
</script>

<div class="flex min-h-screen flex-col">
	<div class="px-4 sm:px-8">
		<Header {isHomepage} />
	</div>

	<main class="grow px-4 sm:px-8">
		{@render children()}
	</main>

	<div class="px-4 sm:px-8">
		<Footer />
	</div>
</div>
