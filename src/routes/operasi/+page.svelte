<script lang="ts">
    let { data } = $props();
</script>

<h1 class="text-2xl font-bold mb-4">Penggunaan Alat Berat</h1>
<ul class="space-y-2">
{#each data?.penggunaanAset as penggunaan}
<li class="pb-2">
    {penggunaan.lokasi} <a href={`/operasi/${penggunaan.id}`} class="link">{penggunaan?.aset?.merk} {penggunaan.pengguna}</a>
</li>
{/each}
</ul>
