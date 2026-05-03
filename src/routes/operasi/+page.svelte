<script>
	import { hitungSelisihHari } from '$lib/utils';

    let { data } = $props();

    // Fungsi format tgl & bulan saja
    const formatTglBulan = (dateStr) => {
        return new Date(dateStr).toLocaleString('id-ID', { 
            day: '2-digit', 
            month: 'long' 
        });
    };

    // Derived state untuk grouping per bulan/tahun
    const groupedData = $derived.by(() => {
        const groups = {};
        data?.operasionalAset?.forEach(op => {
            const date = new Date(op.tanggalMulai);
            // Kunci group: "Januari 2026"
            const monthYear = date.toLocaleString('id-ID', { month: 'long', year: 'numeric' });
            
            if (!groups[monthYear]) groups[monthYear] = [];
            groups[monthYear].push(op);
        });
        return groups;
    });
</script>

<style>
</style>

<h1 class="text-2xl font-bold mb-4">Operasional Alat Berat</h1>
<table class="table-mantab table-pin-rows w-full border-4 border-collapse shadow-[8px_8px_0px_0px_#000]">
    <thead>
        <tr class="">
            <th class="w-32">Tgl & Bulan</th>
            <th>Alat Berat</th>
            <th>Pengguna & Lokasi</th>
            <th>Selesai</th>
        </tr>
    </thead>
    <tbody class="divide-y-2 divide-be-neutral">
        {#each Object.entries(groupedData) as [monthYear, items]}
            <!-- Row Header Kelompok Bulan -->
            <tr class="">
                <td colspan="4" class="text-lg uppercase tracking-widest py-2 px-4">
                    {monthYear}
                </td>
            </tr>

            {#each items as op}
                <tr class="hover:bg-yellow-50 transition-colors border-b-2 border-be-neutral">
                    <td class="font-bold text-center">
                        <a href="/operasi/{op.id}" class="link">{formatTglBulan(op.tanggalMulai)} <br>{hitungSelisihHari(op.tanggalMulai, op.tanggalSelesai)} hari</a>
                    </td>
                    <td class="font-bold">
                        <a href="/aset/{op.aset.id}" class="link hover:underline decoration-2">
                            {op.aset.nama} 
                            <span class="block text-xs font-mono opacity-60">NUP: {op.aset.nup}</span>
                        </a>
                    </td>
                    <td class="text-sm">
                        <span class="font-black uppercase">{op.pengguna}</span>
                        <div class="text-[10px] opacity-70 italic leading-tight uppercase">Loc: {op.lokasi}</div>
                    </td>
                    <td class="text-xs font-mono">
                        {new Date(op.tanggalSelesai).toLocaleString('id-ID', { 
                            hour: '2-digit', 
                            minute: '2-digit',
                            day: '2-digit',
                            month: 'short'
                        })}
                    </td>
                </tr>
            {/each}
        {/each}
    </tbody>
</table>
