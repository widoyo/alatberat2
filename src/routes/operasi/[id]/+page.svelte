<script lang="ts">
	import { enhance } from '$app/forms';
	import Pencil from 'phosphor-svelte/lib/Pencil';
	import ArrowLeftIcon from 'phosphor-svelte/lib/ArrowLeftIcon';
	import Check from 'phosphor-svelte/lib/Check';
	import X from 'phosphor-svelte/lib/X';
	import { toLocalId } from '$lib/utils';

	let { data } = $props();

	// State untuk melacak field mana yang sedang diedit
	let editingField = $state<string | null>(null);
	let tempValue = $state('');

	function startEdit(field: string, value: any) {
		editingField = field;
		tempValue = value;
	}

	function cancelEdit() {
		editingField = null;
		tempValue = '';
	}

	function selectOnFocus(node: HTMLInputElement) {
		node.focus();
		// Opsional: pilih semua teks agar mudah diganti
		// node.select();
	}
</script>

<div class="max-w-2xl">
	<button class="btn mb-4 btn-circle btn-ghost" onclick={() => history.back()}>
		<ArrowLeftIcon size="32" />
	</button>

	<h1 class="mt-4 mb-4 text-2xl font-black">Detail Penggunaan Alat</h1>
	<div class="mb-8 grid grid-cols-[auto_1fr] items-center gap-6">
		<div class="mb-1 text-[10px] tracking-widest opacity-50">
			<span class="text-muted text-base"
				><span class="text-base font-bold">{data.penggunaan.aset.tahunPerolehan}</span>-<span
					>{data.penggunaan.aset.nup}</span
				>
				{data.penggunaan.aset.nama}</span
			>
		</div>
	</div>
	<div class="mt-5 space-y-4">
		<div class="group flex h-12 items-center justify-between border-b border-base-200">
			<div class="flex-1">
				<span class="block text-xs font-bold uppercase opacity-50">Pengguna</span>
				{#if editingField === 'pengguna'}
					<form
						method="POST"
						action="?/updateField"
						use:enhance={() => {
							return async ({ result, update }) => {
								if (result.type === 'success') {
									editingField = null;
									await update();
								}
							};
						}}
						class="flex items-center gap-2"
					>
						<input type="hidden" name="id" value={data.penggunaan.id} />
						<input type="hidden" name="fieldName" value="pengguna" />
						<input
							name="value"
							bind:value={tempValue}
							use:selectOnFocus
							class="input-bordered input w-full focus:outline-none"
						/>
						<button type="submit" class="btn btn-circle btn-sm btn-primary"
							><Check size={16} /></button
						>
						<button type="button" onclick={cancelEdit} class="btn btn-circle btn-ghost btn-sm"
							><X size={16} /></button
						>
					</form>
				{:else}
					<div class="flex items-center justify-between">
						<a
                            role="button"
                            href="#top"
							class="border-b border-dotted text-lg font-medium"
							onclick={() => startEdit('pengguna', data.penggunaan.pengguna)}
							>{data.penggunaan.pengguna}</a
						>
					</div>
				{/if}
			</div>
		</div>

		<div class="group flex h-12 items-center justify-between border-b border-base-200">
			<div class="flex-1">
				<span class="block text-xs font-bold uppercase opacity-50">Lokasi</span>
				{#if editingField === 'lokasi'}
					<form
						method="POST"
						action="?/updateField"
						use:enhance={() => {
							return async ({ result, update }) => {
								if (result.type === 'success') {
									editingField = null;
									await update();
								}
							};
						}}
						class="flex items-center gap-2"
					>
						<input type="hidden" name="id" value={data.penggunaan.id} />
						<input type="hidden" name="fieldName" value="lokasi" />
						<input
							name="value"
							bind:value={tempValue}
							class="input-bordered input w-full focus:outline-none"
						/>
						<button type="submit" class="btn btn-circle btn-sm btn-primary"
							><Check size={16} /></button
						>
						<button type="button" onclick={cancelEdit} class="btn btn-circle btn-ghost btn-sm"
							><X size={16} /></button
						>
					</form>
				{:else}
					<div class="flex items-center justify-between">
						<a
                            role="button"
                            href="#top"
							class="border-b border-dotted text-lg font-medium"
							onclick={() => startEdit('lokasi', data.penggunaan.lokasi)}
							>{data.penggunaan.lokasi || 'Tidak ada'}</a
						>
					</div>
				{/if}
			</div>
		</div>
		<div class="grid grid-cols-2 gap-4 border-b border-base-200">
			<div class="group flex h-16 items-center justify-between border-r border-base-200 pr-4">
				<div class="flex-1">
					<span class="block text-[10px] font-bold uppercase opacity-50">Mulai</span>
					{#if editingField === 'tanggalMulai'}
						<form
							method="POST"
							action="?/updateField"
							use:enhance={() => {
								return async ({ result, update }) => {
									if (result.type === 'success') {
										editingField = null;
										await update();
									}
								};
							}}
							class="flex items-center gap-1"
						>
							<input type="hidden" name="id" value={data.penggunaan.id} />
							<input type="hidden" name="fieldName" value="tanggalMulai" />
							<input
								type="date"
								name="value"
								bind:value={tempValue}
								use:selectOnFocus
								class="input-bordered input input-sm w-full focus:outline-none"
							/>
							<button type="submit" class="btn btn-circle btn-xs btn-primary"
								><Check size={14} /></button
							>
							<button type="button" onclick={cancelEdit} class="btn btn-circle btn-ghost btn-sm"
								><X size={14} /></button
							>
						</form>
					{:else}
						<div class="flex items-center justify-between">
							<a
								role="button"
								class="text-md border-b border-dotted font-medium"
								onclick={() => startEdit('tanggalMulai', toLocalId(data.penggunaan.tanggalMulai))}
							>
								{toLocalId(data.penggunaan.tanggalMulai) || '-'}
							</a>
							<Pencil size={14} class="opacity-0 transition-opacity group-hover:opacity-100" />
						</div>
					{/if}
				</div>
			</div>

			<div class="group flex h-16 items-center justify-between pl-2">
				<div class="flex-1">
					<span class="block text-[10px] font-bold uppercase opacity-50">Selesai</span>
					{#if editingField === 'tanggalSelesai'}
						<form
							method="POST"
							action="?/updateField"
							use:enhance={() => {
								return async ({ result, update }) => {
									if (result.type === 'success') {
										editingField = null;
										await update();
									}
								};
							}}
							class="flex items-center gap-1"
						>
							<input type="hidden" name="id" value={data.penggunaan.id} />
							<input type="hidden" name="fieldName" value="tanggalSelesai" />
							<input
								type="date"
								name="value"
								bind:value={tempValue}
								use:selectOnFocus
								class="input-bordered input input-sm w-full focus:outline-none"
							/>
							<button type="submit" class="btn btn-circle btn-xs btn-primary"
								><Check size={14} /></button
							>
							<button type="button" onclick={cancelEdit} class="btn btn-circle btn-ghost btn-sm"
								><X size={14} /></button
							>
						</form>
					{:else}
						<div class="flex items-center justify-between">
							<button
								class="text-md border-b border-dotted font-medium"
								onclick={() =>
									startEdit('tanggalSelesai', toLocalId(data.penggunaan.tanggalSelesai))}
							>
								{toLocalId(data.penggunaan.tanggalSelesai) || '-'}
                                </button>
							<Pencil size={14} class="opacity-0 transition-opacity group-hover:opacity-100" />
						</div>
					{/if}
				</div>
			</div>
		</div>
		<div class="group flex h-12 items-center justify-between border-b border-base-200">
			<div class="flex-1">
				<span class="block text-xs font-bold uppercase opacity-50">PIC</span>
				{#if editingField === 'pic'}
					<form
						method="POST"
						action="?/updateField"
						use:enhance={() => {
							return async ({ result }) => {
								if (result.type === 'success') editingField = null;
							};
						}}
						class="flex items-center gap-2"
					>
						<input type="hidden" name="id" value={data.penggunaan.id} />
						<input type="hidden" name="fieldName" value="pic" />
						<input
							name="value"
							bind:value={tempValue}
                            use:selectOnFocus
							class="input-bordered input input-sm w-full focus:outline-none"
						/>
						<button type="submit" class="btn btn-circle btn-sm btn-primary"
							><Check size={16} /></button
						>
						<button type="button" onclick={cancelEdit} class="btn btn-circle btn-ghost btn-sm"
							><X size={16} /></button
						>
					</form>
				{:else}
					<div class="flex items-center justify-between">
						<button class="text-lg border-b border-dotted font-medium" onclick={() => startEdit('pic', data.penggunaan.pic)}>{data.penggunaan.pic}</button>
					</div>
				{/if}
			</div>
		</div>

	</div>
</div>
