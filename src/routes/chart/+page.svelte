<!-- Hello! This is the main page of your app -->
<script>
	import * as d3 from 'd3'
	import data from '$lib/data/cyclist-count-fremont.json'

	const WIDTH = 900;
	const HEIGHT = 600;
	const PADDING = 50;

	let filtData = data.filter((d) => d.year === 2025)

	let yAxisG, xAxisG;

	const scaleY = d3
			.scaleLinear()
			.domain(d3.extent(filtData, (d) => d.count))
			.range([HEIGHT - PADDING, PADDING])
	;

	const yAxis = d3.axisLeft(scaleY);

	const scaleX = d3
			.scaleTime()
			.domain(d3.extent(filtData, (d) => new Date(d.date)))
			.range([PADDING, WIDTH - PADDING])
	

	const xAxis = d3.axisBottom(scaleX).tickFormat(d3.timeFormat('%b'));

	$effect(() => {
		d3.select(yAxisG).call(yAxis);
		d3.select(xAxisG).call(xAxis);
	});
</script>

<div class="app-container">
	<svg width={WIDTH} height={HEIGHT}>
		<g bind:this={yAxisG} transform="translate({PADDING}, 0)"></g>
		<g bind:this={xAxisG} transform="translate(0, {HEIGHT - PADDING})"></g>
		{#each filtData as dataPoint}
			<circle 
				key={dataPoint.count}
				cx={scaleX(new Date(dataPoint.date))} 
				cy={scaleY(dataPoint.count)}
				r={2}>
			</circle>
		{/each}
	</svg>
</div>

<style>
	/* YOUR CSS GOES HERE */
	.app-container {
		margin: 80px 0px;
		width: 100%;
		height: 650px;
		padding: 20px;
		background-color: #e3e3e3;
	}
</style>
