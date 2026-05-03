<script lang="ts">
    import type { PageProps } from './$types';

    let { data }: PageProps = $props();
</script>
<h1 class="text-2xl font-bold mb-4">Pemeliharaan Alat Berat</h1>
<ul class="space-y-2">
{#each data?.pemeliharaanAset as pemeliharaan}
<li class="pb-2">
    {pemeliharaan.lokasi} <a href={`/pemeliharaan/${pemeliharaan.id}`} class="link">{pemeliharaan?.aset?.merk} {pemeliharaan.pelaksana}</a>
</li>
{/each}
</ul>