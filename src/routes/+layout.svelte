<script lang="ts">
	import favicon from "#lib/assets/favicon.svg";
	import type { LayoutProps } from "./$types";
	import "#lib/global.css";

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>
<header>
	<nav aria-label="Main navigation">
		<a href="./" class="logo" aria-label="Home">Great Conversations</a>

		<ul class="navLinks">
			<li><a href="./about">About</a></li>
			<li><a href="./writing">Writing</a></li>
		</ul>
	</nav>
</header>
<main>
	<div class="content">
		{@render children()}
	</div>
</main>

<style>
	header nav {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: var(--pad);
		margin: auto;
	}
	.navLinks {
		display: flex;
		gap: var(--pad);
		list-style: none;
		margin: 0;
		padding: 0 var(--pad-small);
		align-items: center;
	}
</style>
