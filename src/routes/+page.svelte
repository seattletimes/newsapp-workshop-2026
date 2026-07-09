<!-- Hello! This is the main page of your app -->
<script>
	let eggCount = $state(1);
</script>

<div class="app-container">
	<h1>hello world!</h1>
	<p>i love {eggCount} eggs</p>
	<button onclick={eggCount++}>MORE EEGGS!!!</button>
</div>

<style>
	/* YOUR CSS GOES HERE */
	.app-container {
		margin: 80px 0px;
		width: 100%;
		height: 650px;
		background-color: #e3e3e3;
	}

	h1 {
		font-family: 'Sun', sans-serif;
	}
</style>
