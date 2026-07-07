<!-- Hello! This is the main page of your app -->
<script>
	import { onMount } from 'svelte';
	import { mq } from '$lib/hooks/isMobile.svelte';

	const mobile = $derived(mq.current);

	onMount(async () => {
		// Sidechain tells the parent Wordpress page to adjust the container height to match your app height.
		const Sidechain = (await import('@nprapps/sidechain')).default;
		Sidechain.registerGuest();
	});

	// YOUR JAVASCRIPT GOES HERE
</script>

<div class="app-container">
	<!-- ADD YOUR HTML ELEMENTS HERE -->
	 <h1>hullo</h1>
</div>

<style>
	/* YOUR CSS GOES HERE */
	.app-container {
		margin: 80px 0px;
		width: 100%;
		height: 650px;
		background-color: #e3e3e3;
	}
</style>
