<script lang="ts">
  import { page } from '$app/stores';
	const { data } = $props();
	import UserIcon from 'phosphor-svelte/lib/UserIcon';

  const currentUrl = $derived($page.url.pathname + $page.url.search);

</script>

<div class="navbar bg-base-100 shadow-sm">
	<div class="navbar-start">
		<a href="/" class="btn text-xl btn-ghost">Mantab</a>
	</div>
	<div class="navbar-center hidden lg:flex">
		<ul class="menu menu-horizontal px-1">
			<li><a href="/">Home</a></li>
			<li>
				<details>
					<summary>Data</summary>
					<ul class="z-1 w-40 bg-base-100 p-2">
						<li><a href="/alatberat">Alat Berat</a></li>
						<li><a href="/bbm">Riwayat BBM</a></li>
						<li><a href="/operator">Operator</a></li>
						<li><a href="/operasi">Operasi Alat Berat</a></li>
					</ul>
				</details>
			</li>
			<li><a href="/op">Aktifitas</a></li>
		</ul>
	</div>
	<div class="navbar-end">
		<div class="dropdown">
			<div tabindex="0" role="button" class="btn btn-ghost lg:hidden">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					class="h-5 w-5"
					fill="none"
					viewBox="0 0 24 24"
					stroke="currentColor"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M4 6h16M4 12h8m-8 6h16"
					/>
				</svg>
			</div>
			<ul
				tabindex="-1"
				class="dropdown-content menu z-1 mt-3 w-52 rounded-box bg-base-100 p-2 shadow"
			>
				<li><a href="/">Home</a></li>
				<li>
					<a href="/">Data</a>
					<ul class="p-2">
						<li><a href="/alatberat">Alat Berat</a></li>
						<li><a href="/bbm">Riwayat BBM</a></li>
						<li><a href="/operator">Operator</a></li>
						<li><a href="/operasi">Operasi Alat Berat</a></li>
					</ul>
				</li>
				<li><a href="/">Item 3</a></li>
			</ul>
		</div>
		{#if data.user}
			<div class="flex items-center gap-2 text-xs md:text-base">
				<div class="flex items-center gap-1">
					<UserIcon />
					<span>{data.user.username}</span>
				</div>

				<span class="opacity-30">|</span>

				<form method="POST" action="/?/logout">
					<button class="font-semibold transition-colors hover:text-error"> Logout </button>
				</form>
			</div>
		{:else}
			<div>
				<a href="/login?next={encodeURIComponent(currentUrl)}" class="hover:underline">Login</a>
			</div>
		{/if}
	</div>
</div>
