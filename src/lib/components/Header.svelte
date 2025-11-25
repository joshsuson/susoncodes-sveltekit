<script lang="ts">
	import Logo from './Logo.svelte';

	interface Props {
		isHomepage: boolean;
	}

	let { isHomepage }: Props = $props();

	const headerClasses = $derived(isHomepage ? 'max-w-xl mx-auto my-12' : 'max-w-7xl mx-auto my-12');

	const contentClasses = $derived(
		isHomepage
			? 'flex items-center justify-center px-4 py-1'
			: 'flex items-center justify-between px-4 py-1'
	);
</script>

<header box-="round" shear-="top" class={headerClasses}>
	<div class="ml-2 inline bg-(--background0) px-2">
		<span>navigation</span>
	</div>
	<div class={contentClasses}>
		{#if !isHomepage}
			<div>
				<div>
					<Logo />
				</div>
			</div>
		{/if}
		<nav class="flex items-center space-x-4">
			<a class="underline" href="/">Home</a>
			<a class="underline" href="/blog">Blog</a>
			<a class="underline" href="/projects">Projects</a>
			<button variant-="green" box-="round" class="px-4!">Get To Know Me!</button>
		</nav>
	</div>
</header>
