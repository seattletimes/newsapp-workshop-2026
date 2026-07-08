<!-- Hello! This is the main page of your app -->
<script>
	import { onMount } from 'svelte';
	import { mq } from '$lib/hooks/isMobile.svelte';

	const mobile = $derived(mq.current);
	import data from '$lib/data/cyclist-count-fremont.json';

	import * as d3 from 'd3';

	onMount(async () => {
		// Sidechain tells the parent Wordpress page to adjust the container height to match your app height.
		const Sidechain = (await import('@nprapps/sidechain')).default;
		Sidechain.registerGuest();
	});

	let selectedYear = $state(2025);

	const WIDTH = 1200;
	const HEIGHT = 600;
	const PADDING = 50;

	// YOUR JAVASCRIPT GOES HERE
	// let pigeonCount = $state(1);

	// console.log(filtData);
	const years = [...new Set(data.map((d) => d.year))];

	const filtData = $derived(data.filter((d) => d.year === selectedYear));

	let yAxisG, xAxisG;

	const scaleY = $derived(
		d3
			.scaleLinear()
			.domain(d3.extent(filtData, (d) => d.count))
			.range([HEIGHT - PADDING, PADDING])
	);

	const yAxis = $derived(d3.axisLeft(scaleY));

	const scaleX = $derived(
		d3
			.scaleTime()
			.domain(d3.extent(filtData, (d) => new Date(d.date)))
			.range([PADDING, WIDTH - PADDING])
	);

	const xAxis = $derived(d3.axisBottom(scaleX).tickFormat(d3.timeFormat('%b')));

	$effect(() => {
		d3.select(yAxisG).call(yAxis);
		d3.select(xAxisG).call(xAxis);
	});

	const barWidth = (WIDTH - PADDING * 2) / 365;
</script>

<div class="app-container">
	<!-- <h1>hello world!</h1>
	<p>i love {pigeonCount} pigeons</p>
	<button onclick={() => pigeonCount++}>MORE PIGEONS</button> -->
	<h1>Total Fremont bridge crossings by bike</h1>
	<label for="years">Select a year: </label>
	<select bind:value={selectedYear}>
		{#each years as year}
			<option value={year}>{year}</option>
		{/each}
	</select>
	<svg width={WIDTH} height={HEIGHT}>
		<g bind:this={yAxisG} transform="translate({PADDING}, 0)"></g>
		<g bind:this={xAxisG} transform="translate(0, {HEIGHT - PADDING})"></g>
		<g>
			{#each filtData as day}
				<rect
					x={scaleX(new Date(day.date)) - barWidth / 2}
					y={scaleY(day.count)}
					width={barWidth}
					height={HEIGHT - PADDING - scaleY(day.count)}
					stroke={'#0a517a'}
					fill={'#387ea6'}
					onmouseenter={() => d3.select(this).attr('fill', 'darkblue')}
					onmouseleave={() => d3.select(this).attr('fill', '#387ea6')}
				></rect>
				<!-- <circle cx={scaleX(new Date(day.date))} cy={scaleY(day.count)} r={2}> </circle> -->
			{/each}
		</g>
	</svg>
</div>

<style>
	/* YOUR CSS GOES HERE */
	.app-container {
		margin: 80px 0px;
		width: 100%;
		height: 650px;
		padding: 20px;
		/* background-color: #e3e3e3; */
	}

	h1 {
		font-family: 'Dagny', sans-serif;
	}

	select {
		font-family: 'Dagny', sans-serif;
	}

	label {
		font-family: 'Dagny', sans-serif;
	}

	svg {
		/* border: 1px solid cornflowerblue; */
	}
</style>
