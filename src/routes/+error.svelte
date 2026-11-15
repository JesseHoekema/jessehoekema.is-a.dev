<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>{page.status} - Jesse Hoekema</title>
</svelte:head>

<div class="error-page">
	<h1>{page.status}</h1>
	<p>{page.error?.message ?? 'Something went wrong'}</p>
	<a href="/">Return home</a>
</div>

<style>
	.error-page {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 8px;
		padding: 20px;
		text-align: center;
		color: var(--title-color);
	}

	h1 {
		font-size: clamp(90px, 28vw, 150px);
		font-weight: 700;
		line-height: 1;
		margin: 0;
		animation: bounce 2s infinite;
	}

	p {
		margin: 0;
		color: var(--about-description);
	}

	a {
		color: var(--link);
		text-decoration: underline;
	}

	@keyframes bounce {
		0%,
		20%,
		50%,
		80%,
		100% {
			transform: translateY(0);
		}

		40% {
			transform: translateY(-20px);
		}

		60% {
			transform: translateY(-10px);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		h1 {
			animation: none;
		}
	}
</style>
