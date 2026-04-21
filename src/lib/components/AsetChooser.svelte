<script lang="ts">
    import { enhance } from '$app/forms';

    // Mendefinisikan Props di Svelte 5
    let { asets = [], selectedUnitId = null } = $props();

    // Logika turunan tetap sama
    const unitTerpilih = $derived(
        asets.find(u => u.id.toString() === selectedUnitId)
    );
    const jumlahAlat = $derived(asets.length);

    let autoForm = $state<HTMLFormElement | null>(null);
    
    $effect(() => {
        if (jumlahAlat === 1 && !selectedUnitId && autoForm) {
            autoForm.requestSubmit();
        }
    });
</script>

<div class="bg-base-200/50 p-4 rounded-xl border border-base-300">
    {#if unitTerpilih}
        <div class="flex items-center justify-between">
            <div>
                <span class="text-xs text-muted font-thin block uppercase">Unit Aktif</span>
                <span class="text-lg font-black">{unitTerpilih.tahunPerolehan}-{unitTerpilih.nup} {unitTerpilih.nama}</span>
            </div>
            
            <form method="POST" action="?/clearUnit" use:enhance>
                <button class="btn btn-ghost btn-sm font-thin text-error">
                    Ganti Alat
                </button>
            </form>
        </div>

    {:else if jumlahAlat > 1}
        <div class="py-4 text-center">
            <h3 class="mb-4 font-bold text-lg text-pretty">Pilih Alat Hari Ini:</h3>
            <div class="grid grid-cols-1 gap-3">
                {#each asets as unit (unit.id)}
                    <form method="POST" action="?/pilihUnit" use:enhance>
                        <input type="hidden" name="unitId" value={unit.id} />
                        <button type="submit" class="btn btn-outline btn-primary h-16 w-full text-lg">
                            <span class="font-thin">{unit.tahunPerolehan}-{unit.nup}</span> {unit.nama}
                        </button>
                    </form>
                {/each}
            </div>
        </div>

    {:else if jumlahAlat === 1}
        <form bind:this={autoForm} method="POST" action="?/pilihUnit" use:enhance class="hidden">
            <input type="hidden" name="unitId" value={asets[0].id} />
        </form>
        <div class="flex items-center gap-3">
            <span class="loading loading-spinner loading-sm"></span>
            <p class="text-sm italic">Mengunci unit {asets[0].nama}...</p>
        </div>
    {/if}
</div>