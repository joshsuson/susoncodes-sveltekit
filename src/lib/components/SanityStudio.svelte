<script lang="ts">
	import { onMount } from 'svelte'
	import type { Config } from 'sanity'

	interface Props {
		config: Config
	}

	let { config }: Props = $props()

	let studioContainer: HTMLDivElement

	onMount(() => {
		let unmount: (() => void) | undefined

		import('sanity').then(({ renderStudio }) => {
			unmount = renderStudio(studioContainer, config)
		})

		return () => {
			unmount?.()
		}
	})
</script>

<svelte:head>
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<meta name="robots" content="noindex" />
	<meta name="referrer" content="same-origin" />
</svelte:head>

<div bind:this={studioContainer} class="sanity-studio-container"></div>

<style>
	.sanity-studio-container {
		height: 100vh;
		width: 100%;
		overflow: hidden;
	}

	:global(body) {
		margin: 0;
	}
</style>
