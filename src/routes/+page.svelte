<script lang="ts">
	import { goto } from '$app/navigation';
	import { toLocalId } from '$lib/utils';
	let { data } = $props();

	// State dasar menggunakan Svelte 5 Runes
	let viewDate = $state(new Date());

	// Logika derivatif untuk bulan dan tahun
	let month = $derived(viewDate.getMonth());
	let year = $derived(viewDate.getFullYear());

	const namaBulan = [
		'Januari',
		'Februari',
		'Maret',
		'April',
		'Mei',
		'Juni',
		'Juli',
		'Agustus',
		'September',
		'Oktober',
		'November',
		'Desember'
	];

	// Menghitung grid tanggal secara reaktif
	let daysInMonth = $derived.by(() => {
		const totalDays = new Date(year, month + 1, 0).getDate();
		return Array.from({ length: totalDays }, (_, i) => new Date(year, month, i + 1));
	});

	let startBlankDays = $derived(new Date(year, month, 1).getDay());

	// Fungsi navigasi
	function ubahBulan(offset: number) {
		viewDate = new Date(year, month + offset, 1);
	}

	function keBulanIni() {
		viewDate = new Date();
	}
</script>

<div class="mb-6 text-center">
	<h1 class="text-2xl font-bold">Home</h1>
</div>

<div class="mb-6 max-w-md rounded-xl border border-slate-300 bg-white p-5 shadow-sm">
	<div class="mb-6 flex items-center justify-between">
		<div class="flex flex-col">
			<h2 class="text-lg leading-none font-bold text-slate-800">
				{namaBulan[month]}
			</h2>
			<span class="text-sm font-medium text-slate-500">{year}</span>
		</div>

		<div class="flex gap-1 rounded-lg bg-slate-100 p-1">
			<button
				onclick={() => ubahBulan(-1)}
				class="rounded-md p-2 text-slate-600 transition-all hover:bg-white hover:shadow-sm"
				title="Bulan Sebelumnya"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="18"
					height="18"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2.5"
					stroke-linecap="round"
					stroke-linejoin="round"><path d="m15 18-6-6 6-6" /></svg
				>
			</button>

			<button
				onclick={keBulanIni}
				class="rounded-md px-3 text-xs font-bold tracking-wider text-indigo-600 uppercase transition-all hover:bg-white hover:shadow-sm"
			>
				Hari Ini
			</button>

			<button
				onclick={() => ubahBulan(1)}
				class="rounded-md p-2 text-slate-600 transition-all hover:bg-white hover:shadow-sm"
				title="Bulan Depan"
			>
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="18"
					height="18"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2.5"
					stroke-linecap="round"
					stroke-linejoin="round"><path d="m9 18 6-6-6-6" /></svg
				>
			</button>
		</div>
	</div>

	<div
		class="mb-3 grid grid-cols-7 gap-1 text-center text-[10px] tracking-widest text-gray-500 uppercase"
	>
		<div class="text-red-500">Min</div>
		<div>Sen</div>
		<div>Sel</div>
		<div>Rab</div>
		<div>Kam</div>
		<div>Jum</div>
		<div>Sab</div>
	</div>

	<div class="grid grid-cols-7 gap-2">
		{#each Array(startBlankDays) as _}
			<div class="aspect-square"></div>
		{/each}

		{#each daysInMonth as date}
			{@const dateStr = toLocalId(date)}
			{@const isSun = date.getDay() === 0}
			{@const isToday = date.toDateString() === new Date().toDateString()}
			{@const acts = data.penggunaan.filter((a) => toLocalId(a.tanggalMulai) === dateStr)}
			{@const hasAct = acts.length > 0}

			<button
				onclick={() => hasAct && goto(`/operasi?tanggal=${dateStr}`)}
				disabled={!hasAct}
				class="group relative flex aspect-square flex-col items-center justify-center rounded-lg border border-gray-200 text-sm transition-all
           {hasAct
					? 'cursor-pointer shadow-sm hover:border-indigo-400 hover:bg-indigo-50 active:scale-95'
					: 'cursor-default opacity-80'}"
			>
				<span
					class="z-10 font-medium
      {isToday
						? 'flex h-7 w-7 items-center justify-center rounded-md bg-indigo-300 text-gray-700 shadow-md shadow-indigo-200'
						: isSun
							? 'text-red-500'
							: 'text-gray-500'}
    "
				>
					{date.getDate()}
				</span>

				{#if hasAct}
					<div
						class="absolute bottom-0.5 h-1.5 w-1.5 rounded-full bg-emerald-500 ring-2 ring-white"
					></div>
				{/if}
			</button>
		{/each}
	</div>
</div>
<h2 class="mb-4 text-xl font-bold">Daftar Alat Berat</h2>
<ul class="list rounded-box bg-base-100 shadow-md">
{#each data.asets as item}
  <li class="list-none border-b border-base-300 last:border-none">
    <a
      href="/aset/{item.id}"
      class="grid w-full items-center gap-4 px-4 py-4 transition-colors hover:bg-base-200
             grid-cols-[4rem_1fr_2rem_1.5rem]" 
    >
      <div class="font-mono text-sm opacity-70 truncate">
        {item.tahunPerolehan}-{item.nup}
      </div>

      <div class="font-medium truncate">
        {item.nama}
      </div>

      <div class="flex items-center justify-start">
        {#if item.kondisi === 'baik'}
          <span class="flex items-center gap-1 text-xs text-green-600"> 
            <span class="text-[10px]">●</span> Baik 
          </span>
        {:else if item.kondisi === 'rusak'}
          <span class="flex items-center gap-1 text-xs text-red-600"> 
            <span class="text-[10px]">●</span> Rusak 
          </span>
        {:else if item.kondisi === 'pemeliharaan'}
          <span class="text-xs text-blue-600 font-medium">Maint.</span>
        {/if}
      </div>

      <div class="flex items-center justify-end text-base-content/30">
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="18" 
          height="18" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          stroke-width="2.5" 
          stroke-linecap="round" 
          stroke-linejoin="round"
        >
          <path d="m9 18 6-6-6-6"/>
        </svg>
      </div>
    </a>
  </li>
{/each}
</ul>
