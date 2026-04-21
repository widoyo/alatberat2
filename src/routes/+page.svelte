<script lang="ts">
  import { goto } from '$app/navigation';
  import { toLocalId } from '$lib/utils';
  let { data  } = $props();

  // State dasar menggunakan Svelte 5 Runes
  let viewDate = $state(new Date());

  // Logika derivatif untuk bulan dan tahun
  let month = $derived(viewDate.getMonth());
  let year = $derived(viewDate.getFullYear());

  const namaBulan = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni",
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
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

<div class="text-center mb-6">
<h1>Home</h1>
</div>

<div class="max-w-md border border-slate-300 rounded-xl p-5 mb-6 bg-white shadow-sm">
  <div class="flex items-center justify-between mb-6">
    <div class="flex flex-col">
      <h2 class="text-lg font-bold text-slate-800 leading-none">
        {namaBulan[month]}
      </h2>
      <span class="text-sm text-slate-500 font-medium">{year}</span>
    </div>
    
    <div class="flex gap-1 bg-slate-100 p-1 rounded-lg">
      <button 
        onclick={() => ubahBulan(-1)}
        class="p-2 hover:bg-white hover:shadow-sm rounded-md transition-all text-slate-600"
        title="Bulan Sebelumnya"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
      </button>
      
      <button 
        onclick={keBulanIni}
        class="px-3 text-xs font-bold uppercase tracking-wider hover:bg-white hover:shadow-sm rounded-md transition-all text-indigo-600"
      >
        Hari Ini
      </button>

      <button 
        onclick={() => ubahBulan(1)}
        class="p-2 hover:bg-white hover:shadow-sm rounded-md transition-all text-slate-600"
        title="Bulan Depan"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
      </button>
    </div>
  </div>

  <div class="grid grid-cols-7 gap-1 text-center text-[10px] text-gray-500 uppercase mb-3 tracking-widest">
    <div class="text-red-500">Min</div><div>Sen</div><div>Sel</div><div>Rab</div><div>Kam</div><div>Jum</div><div>Sab</div>
  </div>
  
  <div class="grid grid-cols-7 gap-2">
    {#each Array(startBlankDays) as _}
      <div class="aspect-square"></div>
    {/each}

{#each daysInMonth as date}
  {@const dateStr = toLocalId(date)}
  {@const isSun = date.getDay() === 0}
  {@const isToday = date.toDateString() === new Date().toDateString()}
  {@const acts = data.penggunaan.filter(a => toLocalId(a.tanggalMulai) === dateStr)}
  {@const hasAct = acts.length > 0}

  <button 
    onclick={() => hasAct && goto(`/operasi?tanggal=${dateStr}`)}
    disabled={!hasAct}
    class="group aspect-square flex flex-col items-center justify-center border border-gray-200 rounded-lg relative text-sm transition-all
           {hasAct ? 'cursor-pointer hover:border-indigo-400 hover:bg-indigo-50 shadow-sm active:scale-95' : 'cursor-default opacity-80'}"
  >
    <span class="z-10 font-medium
      {isToday ? 'bg-indigo-300 text-gray-700 w-7 h-7 flex items-center justify-center rounded-md shadow-md shadow-indigo-200' : (isSun ? 'text-red-500' : 'text-gray-500')}
    ">
      {date.getDate()}
    </span>
    
    {#if hasAct}
      <div class="absolute bottom-0.5 w-1.5 h-1.5 bg-emerald-500 rounded-full ring-2 ring-white"></div>
    {/if}
  </button>
{/each}
  </div>
</div>
<h2>Penggunaan Alat</h2>
<p>Penggunaan alat berat dalam periode tertentu. {data.penggunaan.length}</p>
<ul>
{#each data.penggunaan as item}
  <li class="list-row">
    <a href="/operasi/{item.id}" class="flex w-full items-center p-4 hover:bg-base-200 transition-colors">
      <div>
        <div class="font-medium">
          {new Date(item.tanggalMulai).toLocaleDateString('id-ID')} - {item.nama}
        </div>
        <div class="text-xs opacity-50">{item.lokasi}</div>
      </div>
    </a>
  </li>
{/each}
</ul>
<h2>Alat Berat</h2>
<ul class="list bg-base-100 rounded-box shadow-md">
{#each data.asets as item}
  <li class="list-row"><a 
        href="/aset/{item.id}" 
        class="flex w-full items-center p-4 hover:bg-base-200 transition-colors"
      >
    <div>
      <div class="">{item.tahunPerolehan}-{item.nup} - {item.nama}
        {#if item.kondisi === 'baik'}
          <span
            class="text-green-600 text-xs"
          >
           ● Baik
          </span>
        {:else if item.kondisi === 'rusak'}
          <span
            class="text-red-600 text-xs"
          >
            ● Rusak
          </span>
              {:else if item.kondisi === 'pemeliharaan'}
                <span
                  class="text-blue-600 text-xs"
                >Pemeliharaan</span>
        {/if}
      </div>
    </div>
  </a>

</li>
{/each}
</ul>