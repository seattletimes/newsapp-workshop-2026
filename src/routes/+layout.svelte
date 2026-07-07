<script>
	import './layout.css';
	import '$lib/css/fonts.css'
	import '$lib/css/global.css'
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head><link rel="icon" href={'https://apps-production.s3.amazonaws.com/static/images/favicon.ico'} /></svelte:head>
{@render children()}

