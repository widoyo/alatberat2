<script lang="ts">
	import { page } from '$app/state';
    let { data } = $props();
	import ArrowCounterClockwise from 'phosphor-svelte/lib/ArrowCounterClockwise';
    const user = $derived(page.data.user);
</script>
<h1 class="text-2xl font-bold mb-4">Operator Alat Berat</h1>
<div class="w-full rounded-box border border-base-200 bg-base-100 shadow-md overflow-hidden">
    <div class="hidden md:grid grid-cols-[2fr_1.5fr_1fr_2fr] gap-4 p-4 bg-base-200 font-bold text-sm">
        <div>Nama Operator</div>
        <div>WhatsApp</div>
        <div>PIN</div>
        <div>Aktivitas Terakhir</div>
    </div>

    <div class="divide-y divide-base-200">
        {#each data?.operators as operator}
            <div class="grid grid-cols-1 md:grid-cols-[2fr_1.5fr_1fr_2fr] gap-2 md:gap-4 p-4 hover:bg-base-50 transition-colors">
                
                <div class="flex items-center">
                    <a href={`/operator/${operator.id}`} class="link font-bold md:font-normal">
                        {operator.nama}
                    </a>
                </div>

                <div class="flex items-center text-sm md:text-base">
                    <span class="md:hidden opacity-50 mr-2 text-xs">WhatsApp:</span>
                    {#if user}{operator.whatsapp}{:else}****{/if}
                </div>

                <div class="flex items-center text-sm">
                    <span class="md:hidden opacity-50 mr-2 text-xs">PIN:</span>
                    <div class="flex items-center gap-2 bg-base-200 md:bg-transparent px-2 py-1 md:p-0 rounded">
                        {#if user }{operator.token} <ArrowCounterClockwise size={14} class="opacity-50" />{:else}****{/if}
                        
                    </div>
                </div>

                <div class="flex items-center text-xs md:text-sm italic md:not-italic">
                    <span class="md:hidden opacity-50 mr-2 text-xs uppercase font-bold">Terakhir:</span>
                    {operator.lastActive ? new Date(operator.lastActive).toLocaleString('id-ID') : 'Tidak aktif'}
                </div>

            </div>
        {/each}
    </div>
</div>