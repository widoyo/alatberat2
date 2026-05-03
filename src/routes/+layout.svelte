<script lang="ts">
	import './layout.css';
	import favicon from '$lib/assets/excavator.svg';
	import NavBar from '$lib/components/NavBar.svelte';

	let { data, children } = $props();
</script>

<svelte:head><link rel="icon" href={favicon} /></svelte:head>
<!-- <NavBar data={data} /> -->
<div class="container mx-auto p-0">
{@render children()}
</div>
