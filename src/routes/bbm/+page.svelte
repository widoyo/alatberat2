<script lang="ts">
    import type { PageProps } from './$types';

    let { data }: PageProps = $props();
</script>

<h1 class="text-2xl font-bold mb-4">BBM Alat Berat</h1>
<ul class="space-y-2">
{#each data?.bbmAset as bbm}
<li class="pb-2">
    {bbm.lokasi} <a href={`/bbm/${bbm.id}`} class="link">{bbm?.aset?.merk} {bbm.jumlah} liter</a>
</li>
{/each}
</ul>