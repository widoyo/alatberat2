<script lang="ts">
	import { enhance } from '$app/forms';
	let { data, form } = $props();
	import Wrench from 'phosphor-svelte/lib/Wrench';
	import X from 'phosphor-svelte/lib/X';
	import MapPinSimpleArea from 'phosphor-svelte/lib/MapPinSimpleArea';
	import Download from 'phosphor-svelte/lib/Download';
	import { toLocalId, hitungSelisihHari } from '$lib/utils.js';

	let showPenggunaanModal = $state(false);
	let showBbmModal = $state(false);
	let showServiceModal = $state(false);
	let showAddOperator = $state(false);
	let loading = $state(false);

	let showEditUnitModal = $state(false);
	let editUnitDialog: HTMLDialogElement | null = $state(null);

	let penggunaanDialog: HTMLDialogElement | null = $state(null);
	let bbmDialog: HTMLDialogElement | null = $state(null);
	let serviceDialog: HTMLDialogElement | null = $state(null);
	let addOperatorDialog: HTMLDialogElement | null = $state(null);

	let dataEditUnit = $state({
		nama: data.unit?.nama || '',
		merk: data.unit?.merk || '',
		tahunPerolehan: data.unit?.tahunPerolehan || '',
		nup: data.unit?.nup || '',
		kondisi: data.unit?.kondisi || 'baik'
	});

	$effect(() => {
		// Tambahkan ke effect yang sudah ada
		if (showEditUnitModal) editUnitDialog.showModal();
		else editUnitDialog?.close();
	});

	let dataPenggunaan = $state({
		pengguna: '',
		pic: '',
		lokasi: '',
		operatorId: '',
		proyek: '',
		intern: true,
		tanggalMulai: new Date().toISOString().slice(0, 16),
		tanggalSelesai: '' // format untuk datetime-local
	});

	let dataService = $state({
		tanggal: new Date().toISOString().slice(0, 16),
		jenisPekerjaan: '',
		deskripsi: '',
		teknisi: '',
		biaya: ''
	});

	let dataOperator = $state({
		nama: '',
		whatsapp: ''
	});

	let dataBbm = $state({
		tanggal: new Date().toISOString().slice(0, 16),
		liter: '',
		harga: '0'
	});

	$effect(() => {
		if (showPenggunaanModal) penggunaanDialog.showModal();
		else penggunaanDialog?.close();
		if (showBbmModal) bbmDialog.showModal();
		else bbmDialog?.close();
		if (showServiceModal) serviceDialog.showModal();
		else serviceDialog?.close();
		if (showAddOperator) addOperatorDialog.showModal();
		else addOperatorDialog?.close();
	});
</script>

<h1 class="mt-4 mb-4 text-2xl font-black">Detail Alat Berat / Aset</h1>
<div class="text-xl opacity-60">
	<div class="me-2 text-xs font-thin uppercase">tahun-nup</div>
	{data?.unit?.tahunPerolehan} - {data?.unit?.nup}
	<span class="ms-3 text-base">{data.unit?.merk}</span>
	{#if data.user}
        <button 
            onclick={() => (showEditUnitModal = true)} 
            class="btn btn-sm btn-ghost border-base-300">
            Edit Unit
        </button>
    {/if}
</div>
<h2 class="text-3xl">{data?.unit?.nama}</h2>

<!-- name of each tab group should be unique -->
<div class="tabs-lift mt-9 tabs">
	<label class="tab">
		<input type="radio" name="riwayat" checked="checked" />
		<MapPinSimpleArea class="me-2 size-4" />
		Penggunaan
	</label>
	<div class="tab-content border-base-300 bg-base-100 p-2">
		<ul class="list ms-0">
			<li class="list-header border-b border-gray-300 uppercase opacity-70">
				<b>{data.unit.penggunaan.length}</b> Penggunaan
			</li>
			{#each data.unit.penggunaan as p}
				<li class="list-row ms-1">
					{p.lokasi}
					{toLocalId(p.tanggalMulai)} - {hitungSelisihHari(p.tanggalSelesai, p.tanggalMulai)} hari
					{p.pengguna}
				</li>
			{/each}
		</ul>
		{#if data.unit.penggunaan.length === 0}
			<div class="p-4 text-center opacity-50">Belum ada data penggunaan.</div>
		{/if}
		{#if data.user && data.unit.kondisi === 'baik'}
			<button
				onclick={() => (showPenggunaanModal = true)}
				class="btn ml-4 hidden font-normal btn-outline btn-primary lg:flex"
			>
				+ Penggunaan
			</button>
		{/if}
	</div>

	<label class="tab">
		<input type="radio" name="riwayat" />
		<Download class="me-2 size-4" />
		BBM
	</label>
	<div class="tab-content border-base-300 bg-base-100 p-2">
		<ul class="list ms-0">
			<li class="list-header border-b border-gray-300 uppercase opacity-70">
				<b>{data.unit?.bahanBakar.length}</b> BBM
			</li>
			{#each data.unit?.bahanBakar as p}
				<li class="list-row ms-1">
					{toLocalId(p.tanggalPengisian)} - {p.jumlahLiter} liter
				</li>
			{/each}
			{#if data.unit?.bahanBakar.length === 0}
				<div class="p-4 text-center opacity-50">Belum ada data pengisian BBM.</div>
			{/if}
		</ul>
		{#if data.user}
			<button
				onclick={() => (showBbmModal = true)}
				class="btn hidden rounded-full font-normal btn-outline btn-primary lg:flex"
			>
				+
			</button>
		{:else}
			<button class="btn btn-disabled rounded-full" disabled> + BBM </button>
		{/if}
	</div>

	<label class="tab">
		<input type="radio" name="riwayat" />
		<Wrench class="me-2 size-4" />
		Pemeliharaan
	</label>
	<div class="tab-content border-base-300 bg-base-100 p-6">
		Daftar Pemeliharaan alat ini
		{#if data.user}
			<button
				onclick={() => (showServiceModal = true)}
				class="btn ml-4 hidden font-normal btn-outline btn-primary lg:flex"
			>
				+ Pemeliharan
			</button>
		{:else}
			<button class="btn btn-disabled" disabled> + Pemeliharaan </button>
		{/if}
	</div>
</div>

<div class="fab md:hidden">
	<!-- a focusable div with tabindex is necessary to work on all browsers. role="button" is necessary for accessibility -->
	<div tabindex="0" role="button" class="btn btn-circle btn-lg btn-primary">+</div>

	<!-- buttons that show up when FAB is open -->
	<div>
		Penggunaan<button class="btn btn-circle btn-lg" onclick={() => (showPenggunaanModal = true)}
			><MapPinSimpleArea size="24" /></button
		>
	</div>
	<div>
		BBM<button class="btn btn-circle btn-lg" onclick={() => (showBbmModal = true)}
			><Download size="24" /></button
		>
	</div>
	<div>
		Service<button class="btn btn-circle btn-lg" onclick={() => (showServiceModal = true)}
			><Wrench size="24" /></button
		>
	</div>
</div>

{#if data?.user}
	<dialog
		id="dlg-penggunaan"
		bind:this={penggunaanDialog}
		onclose={() => (showPenggunaanModal = false)}
		class="modal"
	>
		<form
			method="POST"
			action="?/createUsage"
			class="modal-box"
			use:enhance={() => {
				loading = true;
				return async ({ result, update }) => {
					loading = false;
					if (result.type === 'success') {
						// Reset form data setelah submit
						dataPenggunaan = {
							pengguna: '',
							pic: '',
							lokasi: '',
							operatorId: '',
							proyek: '',
							intern: true,
							tanggalMulai: new Date().toISOString().slice(0, 16),
							tanggalSelesai: ''
						};
						showPenggunaanModal = false; // Tutup modal setelah submit
					}
					await update();
				};
			}}
		>
			<input type="hidden" name="asetId" value={data.unit.id} />
			<input type="hidden" name="intern" value={dataPenggunaan.intern ? 'on' : 'off'} />
			<div class="mb-6 flex items-center justify-between">
				<h3 class="text-lg font-bold">Entry Penggunaan</h3>
				<button
					onclick={() => (showPenggunaanModal = false)}
					class="btn btn-circle btn-ghost btn-sm"><X size={20} /></button
				>
			</div>
			{#if form?.message}
				<div class="mb-4 alert py-2 text-sm alert-error shadow-sm">
					<svg
						xmlns="http://www.w3.org/2000/svg"
						class="h-4 w-4 shrink-0 stroke-current"
						fill="none"
						viewBox="0 0 24 24"
						><path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
						/></svg
					>
					<span>{form.message}</span>
				</div>
			{/if}
			<fieldset class="fieldset">
				<legend class="fieldset-legend">Unit atau Instansi</legend>
				<input
					type="text"
					name="pengguna"
					bind:value={dataPenggunaan.pengguna}
					class="input"
					placeholder="contoh: OP 1, BPBD Provinsi"
					required
				/>
				<p class="label">Nama organisasi yang akan menggunkan alat berat</p>
			</fieldset>
			<fieldset class="fieldset">
				<legend class="fieldset-legend">Lokasi</legend>
				<input
					type="text"
					name="lokasi"
					bind:value={dataPenggunaan.lokasi}
					class="input"
					required
				/>
				<p class="label">Akan dipakai di mana?</p>
			</fieldset>
			<div class="grid grid-cols-2 gap-4">
				<fieldset class="fieldset">
					<legend class="fieldset-legend">Mulai</legend>
					<input
						type="date"
						name="tanggalMulai"
						bind:value={dataPenggunaan.tanggalMulai}
						class="input"
						required
					/>
					<p class="label">Tanggal Mulai</p>
				</fieldset>
				<fieldset class="fieldset">
					<legend class="fieldset-legend">Estimasi Selesai</legend>
					<input
						type="date"
						name="tanggalSelesai"
						bind:value={dataPenggunaan.tanggalSelesai}
						class="input"
						required
					/>
					<p class="label">Estimasi tanggal selesai</p>
				</fieldset>
			</div>
			<fieldset class="fieldset">
				<legend class="fieldset-legend">Operator ({data.operators?.length})</legend>
				<div class="flex items-center gap-2">
					<select
						name="operatorId"
						id="operatorId"
						bind:value={dataPenggunaan.operatorId}
						class="select"
						required
					>
						<option value="" disabled selected>Pilih Operator</option>
						{#each data.operators as op}
							<option value={op.id}>{op.nama}</option>
						{/each}
					</select>
					<button type="button" class="link" onclick={() => (showAddOperator = true)}
						>Tambah Operator</button
					>
				</div>
				<p class="label">Personil yang mengoperasikan alat</p>
			</fieldset>

			<fieldset class="fieldset">
				<legend class="fieldset-legend">PIC</legend>
				<input
					type="text"
					name="pic"
					bind:value={dataPenggunaan.pic}
					class="input"
					placeholder=""
				/>
				<p class="label">Siapa yang bertanggung jawab</p>
			</fieldset>
			<div class="flex items-center gap-4">
				<button type="submit" class="btn btn-primary"> Simpan Data Penggunaan </button>
				<div class="modal-action">
					<button class="btn">Close</button>
				</div>
			</div>
		</form>
	</dialog>

	<dialog id="dlg-bbm" bind:this={bbmDialog} onclose={() => (showBbmModal = false)} class="modal">
		<form
			method="POST"
			action="?/createBbm"
			class="modal-box"
			use:enhance={() => {
				loading = true;
				return async ({ result, update }) => {
					loading = false;
					if (result.type === 'success') {
						// Reset form data setelah submit
						dataBbm = {
							tanggal: new Date().toISOString().slice(0, 16),
							liter: '',
							harga: '0'
						};
						showBbmModal = false; // Tutup modal setelah submit
					}
					await update();
				};
			}}
		>
			<input type="hidden" name="asetId" value={data.unit.id} />
			<div class="mb-6 flex items-center justify-between">
				<h3 class="text-lg font-bold">Pengisian BBM</h3>
				<button onclick={() => (showBbmModal = false)} class="btn btn-circle btn-ghost btn-sm"
					><X size={20} /></button
				>
			</div>
			<fieldset class="fieldset">
				<legend class="fieldset-legend">Tanggal</legend>
				<input type="date" name="tanggal" class="input" placeholder="" />
				<p class="label">Tanggal pengisian BBM</p>
			</fieldset>
			<fieldset class="fieldset">
				<legend class="fieldset-legend">Liter</legend>
				<input type="number" name="liter" class="input" placeholder="" />
				<p class="label">Jumlah liter BBM</p>
			</fieldset>

			<div class="modal-action">
				<button type="submit" class="btn btn-primary">Save</button>
			</div>
		</form>
	</dialog>

	<dialog
		id="dlg-service"
		bind:this={serviceDialog}
		onclose={() => (showServiceModal = false)}
		class="modal"
	>
		<form
			method="POST"
			action="?/createBbm"
			class="modal-box"
			use:enhance={() => {
				loading = true;
				return async ({ result, update }) => {
					loading = false;
					if (result.type === 'success') {
						// Reset form data setelah submit
						dataService = {
							tanggal: new Date().toISOString().slice(0, 16),
							deskripsi: '',
							jenisPekerjaan: '',
							teknisi: '',
							biaya: ''
						};
						showServiceModal = false; // Tutup modal setelah submit
					}
					await update();
				};
			}}
		>
			<div class="mb-6 flex items-center justify-between">
				<input type="hidden" name="asetId" value={data.unit.id} />
				<h3 class="text-lg font-bold">Riwayat Service</h3>
				<button onclick={() => (showServiceModal = false)} class="btn btn-circle btn-ghost btn-sm"
					><X size={20} /></button
				>
			</div>
			<fieldset class="fieldset">
				<legend class="fieldset-legend">Tanggal</legend>
				<input type="date" name="tanggal" class="input" placeholder="" />
				<p class="label">Tanggal pengisian BBM</p>
			</fieldset>
			<fieldset class="fieldset">
				<legend class="fieldset-legend">Jenis Pekerjaan</legend>
				<label
					><input type="checkbox" name="jenisPekerjaan" class="checkbox" value="kelistrikan" />
					Kelistrikan</label
				>
				<label
					><input type="checkbox" name="jenisPekerjaan" class="checkbox" value="mesin" /> Mesin Penggerak</label
				>

				<label
					><input type="checkbox" name="jenisPekerjaan" class="checkbox" value="pneumatik" /> Pneumatik</label
				>
			</fieldset>
			<fieldset class="fieldset">
				<legend class="fieldset-legend">Deskripsi</legend>
				<input type="text" name="deskripsi" class="input" placeholder="" />
				<p class="label">Deskripsi pekerjaan</p>
			</fieldset>
			<fieldset class="fieldset">
				<legend class="fieldset-legend">Biaya</legend>
				<input type="number" name="biaya" class="input" placeholder="" />
				<p class="label">Jumlah biaya service</p>
			</fieldset>
			<div class="modal-action">
				<button type="submit" class="btn btn-primary">Save</button>
				<button class="btn">Close</button>
			</div>
		</form>
	</dialog>

	<dialog
		id="dlg-add-operator"
		bind:this={addOperatorDialog}
		onclose={() => (showAddOperator = false)}
		class="modal"
	>
		<form
			class="modal-box"
			method="POST"
			action="?/createOperator"
			use:enhance={() => {
				return async ({ result, update }) => {
					if (result.type === 'success') {
						showAddOperator = false;
						await update();
					}
				};
			}}
		>
			<div class="mb-6 flex items-center justify-between">
				<h3 class="text-lg font-bold">Tambah Operator</h3>
				<button onclick={() => (showAddOperator = false)} class="btn btn-circle btn-ghost btn-sm"
					><X size={20} /></button
				>
			</div>

			<fieldset class="fieldset">
				<legend class="fieldset-legend">Nama</legend>
				<input
					type="text"
					name="nama"
					bind:value={dataOperator.nama}
					class="input"
					placeholder="contoh: Siti Nurbaya"
					required
				/>
				<p class="label">Nama lengkap</p>
			</fieldset>
			<fieldset class="fieldset">
				<legend class="fieldset-legend">Whatsapp</legend>
				<input
					type="text"
					name="whatsapp"
					bind:value={dataOperator.whatsapp}
					class="input"
					placeholder="contoh: 081234567890"
					required
				/>
				<p class="label">Nomor WhatsApp</p>
			</fieldset>

			<div class="modal-action">
				<button type="button" class="btn btn-ghost" onclick={() => (showAddOperator = false)}>
					Batal
				</button>
				<button type="submit" class="btn btn-primary">Simpan</button>
			</div>
		</form>
	</dialog>

	<dialog
		id="dlg-edit-unit"
		bind:this={editUnitDialog}
		onclose={() => (showEditUnitModal = false)}
		class="modal"
	>
		<form
			method="POST"
			action="?/updateUnit"
			class="modal-box"
			use:enhance={() => {
				loading = true;
				return async ({ result, update }) => {
					loading = false;
					if (result.type === 'success') {
						showEditUnitModal = false;
					}
					await update();
				};
			}}
		>
			<input type="hidden" name="id" value={data.unit.id} />

			<div class="mb-6 flex items-center justify-between">
				<h3 class="text-lg font-bold">Edit Detail Alat Berat</h3>
				<button
					type="button"
					onclick={() => (showEditUnitModal = false)}
					class="btn btn-circle btn-ghost btn-sm"><X size={20} /></button
				>
			</div>

			<fieldset class="fieldset">
				<legend class="fieldset-legend">Nama Alat</legend>
				<input
					type="text"
					name="nama"
					bind:value={dataEditUnit.nama}
					class="input w-full"
					required
				/>
			</fieldset>

			<div class="grid grid-cols-2 gap-4">
				<fieldset class="fieldset">
					<legend class="fieldset-legend">Merk</legend>
					<input type="text" name="merk" bind:value={dataEditUnit.merk} class="input w-full" />
				</fieldset>
				<fieldset class="fieldset">
					<legend class="fieldset-legend">Tahun Perolehan</legend>
					<input
						type="number"
						name="tahunPerolehan"
						bind:value={dataEditUnit.tahunPerolehan}
						class="input w-full"
					/>
				</fieldset>
			</div>

			<fieldset class="fieldset">
				<legend class="fieldset-legend">NUP (Nomor Urut Pendaftaran)</legend>
				<input type="text" name="nup" bind:value={dataEditUnit.nup} class="input w-full" />
			</fieldset>

			<fieldset class="fieldset">
				<legend class="fieldset-legend">Kondisi</legend>
				<select name="kondisi" bind:value={dataEditUnit.kondisi} class="select w-full">
					<option value="baik">Baik</option>
					<option value="rusak_ringan">Rusak Ringan</option>
					<option value="rusak_berat">Rusak Berat</option>
				</select>
			</fieldset>

			<div class="modal-action">
				<button type="button" class="btn" onclick={() => (showEditUnitModal = false)}>Batal</button>
				<button type="submit" class="btn btn-primary" disabled={loading}>
					{loading ? 'Menyimpan...' : 'Update Data'}
				</button>
			</div>
		</form>
	</dialog>
{/if}

<style>
	/* Menghilangkan scrollbar default dialog agar lebih rapi */
	dialog::backdrop {
		animation: fadeIn 0.3s ease-out;
	}
	@keyframes fadeIn {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}
</style>
