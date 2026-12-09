<script lang="ts">
	import favicon from "#lib/assets/favicon.svg";
	import type { LayoutProps } from "./$types";
	import "#lib/global.css";

	import { resolve } from "$app/paths";
	import Logo from "#lib/components/Logo.svelte";

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>
<header>
	<nav aria-label="Main navigation">
		<a href={resolve("/")} class="logo" aria-label="Home"><Logo /></a>

		<ul class="navLinks">
			<li><a href={resolve("/writing")}>Writing</a></li>
		</ul>
	</nav>
</header>
<main>
	{@render children()}
</main>

<style>
	header nav {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: var(--pad);
		margin: auto;
	}
	header nav li {
		margin: 0;
	}
	.navLinks {
		display: flex;
		gap: var(--pad-big);
		list-style: none;
		align-items: center;

		margin: 0;
	}
	main {
		margin: auto;
		max-width: var(--content-width);
		padding: var(--pad-big);
	}
</style>
