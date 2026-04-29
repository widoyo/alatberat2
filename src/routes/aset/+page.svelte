<script lang="ts">
    import { page } from '$app/stores';
    import { goto } from '$app/navigation';
	let { data } = $props();

	const opsiKondisi = ['Semua', 'baik', 'rusak', 'perbaikan'];
	const opsiUrutan = [
		{ label: 'Tahun & NUP', value: 'nup' },
		{ label: 'Nama Alat', value: 'nama' },
		{ label: 'Merk', value: 'merk' }
	];

	let filterKondisi = $derived($page.url.searchParams.get('show') || 'Semua');
	let urutBerdasarkan = $state('nup');

    function handleFilterChange(e: Event) {
        const val = (e.target as HTMLSelectElement).value;
        const url = new URL($page.url);
        
        if (val === 'Semua') {
            url.searchParams.delete('show');
        } else {
            url.searchParams.set('show', val);
        }
        
        goto(url, { replaceState: true, keepFocus: true, noScroll: true });
    }

	let filteredAset = $derived(
		data?.asets
			?.filter((item) => {
				const matchKondisi = filterKondisi === 'Semua' || item.kondisi === filterKondisi;
				return matchKondisi;
			})
			.sort((a, b) => {
				if (urutBerdasarkan === 'nup') {
					const nupA = `${a.tahunPerolehan}-${a.nup}`;
					const nupB = `${b.tahunPerolehan}-${b.nup}`;
					return nupA.localeCompare(nupB);
				} else if (urutBerdasarkan === 'nama') {
					return a.nama.localeCompare(b.nama);
				} else if (urutBerdasarkan === 'merk') {
					return (a.merk || '').localeCompare(b.merk || '');
				}
				return 0;
			}) || []
	);
</script>

<h1 class="mt-4 mb-4 text-2xl font-black">Alat Berat</h1>

<div class="mb-4 flex flex-wrap gap-2">
	<select class="select-bordered select w-full max-w-xs" value={filterKondisi} onchange="{handleFilterChange}">
		<option value="Semua">Semua ({data?.asets?.length || 0})</option>
		{#each opsiKondisi.slice(1) as k}
			<option value={k}>{k.charAt(0).toUpperCase() + k.slice(1)}</option>
		{/each}
	</select>

	<select class="select-bordered select w-full max-w-xs" bind:value={urutBerdasarkan}>
		{#each opsiUrutan as opsi}
			<option value={opsi.value}>{opsi.label}</option>
		{/each}
	</select>
</div>
<ul class="list rounded-box bg-base-100 shadow-md">
	{#each filteredAset as item (item.id)}
		<li class="list-none border-b border-base-300 last:border-none">
			<a
				href="/aset/{item.id}"
				class="grid w-full grid-cols-[4rem_1fr_2rem_1.5rem] items-center gap-4 px-4 py-4 transition-colors
             hover:bg-base-200"
			>
				<div class="truncate font-mono text-sm opacity-70">
					{item.tahunPerolehan}-{item.nup}
				</div>

				<div class="truncate font-medium">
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
						<span class="text-xs font-medium text-blue-600">Maint.</span>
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
						<path d="m9 18 6-6-6-6" />
					</svg>
				</div>
			</a>
		</li>
	{/each}
</ul>
