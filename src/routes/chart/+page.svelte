<!-- Hello! This is the main page of your app -->
<script>
	const WIDTH = 1200;
	const HEIGHT = 600;
	const PADDING = 50;

	// let yAxisG, xAxisG;

	// const scaleY = $derived(
	// 	d3
	// 		.scaleLinear()
	// 		.domain(d3.extent(filtData, (d) => d.count))
	// 		.range([HEIGHT - PADDING, PADDING])
	// );

	// const yAxis = $derived(d3.axisLeft(scaleY));

	// const scaleX = $derived(
	// 	d3
	// 		.scaleTime()
	// 		.domain(d3.extent(filtData, (d) => new Date(d.date)))
	// 		.range([PADDING, WIDTH - PADDING])
	// );

	// const xAxis = $derived(d3.axisBottom(scaleX).tickFormat(d3.timeFormat('%b')));

	// $effect(() => {
	// 	d3.select(yAxisG).call(yAxis);
	// 	d3.select(xAxisG).call(xAxis);
	// });
</script>

<div class="app-container">
	<svg width={WIDTH} height={HEIGHT}>
		<g bind:this={yAxisG} transform="translate({PADDING}, 0)"></g>
		<g bind:this={xAxisG} transform="translate(0, {HEIGHT - PADDING})"></g>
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
