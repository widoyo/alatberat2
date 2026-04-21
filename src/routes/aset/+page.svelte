<script lang="ts">
	let { data } = $props();

	const opsiKondisi = ['Semua', 'baik', 'rusak', 'perbaikan'];
	const opsiUrutan = [
        { label: 'Tahun & NUP', value: 'nup' },
        { label: 'Nama Alat', value: 'nama' },
        { label: 'Merk', value: 'merk' }
    ];

	let filterKondisi = $state('Semua');
	let urutBerdasarkan = $state('nup');

	let filteredAset = $derived(
		data?.asets?.filter((item) => {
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

<div class="flex flex-wrap gap-2 mb-4">
    <select class="select-bordered select w-full max-w-xs" bind:value={filterKondisi}>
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
		{@const kondisiClass = {
        'baik': '',
        'rusak': 'bg-red-400/20 line-through opacity-70',
        'perbaikan': 'bg-base-300 line-through opacity-70'
    }[item.kondisi] || ''}
		<li class="list-row {kondisiClass}">
		  <b>{item.tahunPerolehan}-{item.nup}</b> {item.nama} <span class="text-xs opacity-75">{item.merk}</span>
		<a href={`/aset/${item.id}`} class="link">Detail</a>
		</li>
	{/each}
</ul>
