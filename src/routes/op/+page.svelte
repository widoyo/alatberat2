<script lang="ts">
	import { enhance } from '$app/forms';
	import AsetChooser from '$lib/components/AsetChooser.svelte';

	let { data, form } = $props();
	// State Svelte 5
	let pin = $state<string[]>(['', '', '', '']);
	let inputs = $state<(HTMLInputElement | null)[]>([]);
	let formElement = $state<HTMLFormElement | null>(null);
	let selectedUnitId = $state<number | null>(null);

    const daftarWaktu = Array.from({ length: 48 }, (_, i) => {
    const jam = Math.floor(i / 2).toString().padStart(2, '0');
    const menit = (i % 2 === 0) ? '00' : '30';
    return `${jam}:${menit}`;
  });

  let jamMulai = $state('08:00');
  let jamSelesai = $state('17:00');

	// Derived: Gabungkan array menjadi string utuh untuk input hidden
	const fullPin = $derived(pin.join(''));
	const isComplete = $derived(pin.every((digit) => digit !== ''));

	$effect(() => {
		if (form?.message) {
			pin = ['', '', '', ''];
			inputs[0]?.focus();
		}
	});

	// Effect: Submit form otomatis jika 4 digit terpenuhi
	$effect(() => {
		if (isComplete && formElement) {
			formElement.requestSubmit();
		}
	});

	function handleChange(e: Event & { currentTarget: HTMLInputElement }, i: number) {
		const value = e.currentTarget.value;
		if (!/^\d*$/.test(value)) {
			pin[i] = '';
			return;
		}
		pin[i] = value.slice(-1);
		if (pin[i] && i < 3) {
			inputs[i + 1]?.focus();
		}
	}

	function handleKeyDown(e: KeyboardEvent, i: number) {
		if (e.key === 'Backspace' && !pin[i] && i > 0) {
			inputs[i - 1]?.focus();
		}
	}

	function handlePaste(e: ClipboardEvent) {
		e.preventDefault();
		const pasteData = e.clipboardData?.getData('text') || '';
		const digits = pasteData.match(/\d/g)?.slice(0, 4) || [];

		digits.forEach((digit, i) => {
			if (i < 4) pin[i] = digit;
		});

		const nextFocusIndex = digits.length > 0 ? Math.min(digits.length, 3) : 0;
		inputs[nextFocusIndex]?.focus();
	}
</script>

<div class="op-container">
	{console.log('Render op page with data: ', data)}
	{#if !data.authenticated}
		<form method="POST" action="?/login" use:enhance bind:this={formElement} class="pin-wrapper">
			<input type="hidden" name="pin" value={fullPin} />
			<div class="login-header">
				<h3>Input PIN Operator</h3>

				{#if form?.message}
					<p class="error-msg">{form.message}</p>
				{/if}
			</div>
			<div class="pin-container">
				{#each pin as _, i}
					<input
						type="text"
						inputmode="numeric"
						maxlength="1"
						bind:value={pin[i]}
						bind:this={inputs[i]}
						oninput={(e) => handleChange(e, i)}
						onkeydown={(e) => handleKeyDown(e, i)}
						onpaste={handlePaste}
						autocomplete="one-time-code"
						class:input-error={form?.message}
					/>
				{/each}
			</div>

			<noscript>
				<button type="submit">Login</button>
			</noscript>
		</form>
	{:else}
		<header>
			<div class="flex flex-col items-center gap-4">
				<form method="POST" class="flex items-center gap-4" action="?/logout" use:enhance>
					<p class="text-muted">{data.operator?.nama}</p>
					<button class="btn float-end cursor-pointer rounded-full btn-outline btn-xs"
						>Logout</button
					>
				</form>

				<AsetChooser asets={data.operator?.aset || []} selectedUnitId={data.selectedUnitId} />
			</div>
		</header>

		<section class="entry-section">
			<form method="POST" action="?/entry" use:enhance class="space-y-4">
      <input type="hidden" name="unitId" value={data.selectedUnitId} />
      	<div class="flex gap-4">
					<div class="form-control flex-1">
						<label for="jam_mulai" class="label text-xs font-bold opacity-60">JAM MULAI</label>
						<select
							name="jam_mulai"
							id="jam_mulai"
							class="select-bordered select w-full"
							bind:value={jamMulai}
						>
							{#each daftarWaktu as waktu}
								<option value={waktu}>{waktu}</option>
							{/each}
						</select>
					</div>

					<div class="form-control flex-1">
						<label for="jam_selesai" class="label text-xs font-bold opacity-60">JAM SELESAI</label>
						<select
							name="jam_selesai"
							id="jam_selesai"
							class="select-bordered select w-full"
							bind:value={jamSelesai}
						>
							{#each daftarWaktu as waktu}
								<option value={waktu}>{waktu}</option>
							{/each}
						</select>
					</div>
				</div>

				<div class="form-control">
					<label for="mh_akhir" class="label text-xs font-bold opacity-60"
						>MH (MACHINE HOUR) AKHIR</label
					>
					<input
						type="number"
						step="0.1"
						name="akhirHm"
						id="mh_akhir"
						class="input-bordered input w-full text-center font-mono text-xl"
						placeholder="0.0"
						required
					/>
				</div>

				<details class="collapse-arrow collapse border border-base-300 bg-base-200/50">
					<summary class="collapse-title text-sm font-medium">Catatan & Kendala (Opsional)</summary>
					<div class="collapse-content space-y-3">
						<textarea
							name="deskripsiAktifitas"
							class="textarea-bordered textarea h-20 w-full"
							placeholder="Deskripsi aktivitas..."
						></textarea>
						<textarea
							name="catatanMasalah"
							class="textarea-bordered textarea h-20 w-full textarea-error"
							placeholder="Catatan kendala/kerusakan..."
						></textarea>
					</div>
				</details>

				<button type="submit" class="btn h-16 btn-block text-lg btn-primary">
					Simpan Aktivitas
				</button>
			</form>
		</section>

		<section class="history-section">
			<h3>Entry Terakhir</h3>
			<ul>
				{#each data.history as item}
					<li><strong>{item.time}</strong>: {item.info}</li>
				{/each}
			</ul>
		</section>
	{/if}
</div>

<style>
	.op-container {
		max-width: 600px;
		font-family: sans-serif;
	}
	header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		border-bottom: 2px solid #eee;
		padding-bottom: 1rem;
	}
	.entry-section {
		margin: 2rem 0;
		padding: 1rem;
		background: #f9f9f9;
	}
	.pin-container {
		display: flex;
		gap: 12px;
		justify-content: center;
	}

	.pin-container input {
		width: 45px;
		height: 55px;
		text-align: center;
		font-size: 28px;
		border: 2px solid #ddd;
		border-radius: 12px;
		outline: none;
		transition: all 0.2s ease;
		-webkit-text-security: disc; /* Bullet display */
	}

	input:focus {
		border-color: #ff3e00;
		box-shadow: 0 0 0 4px rgba(255, 62, 0, 0.1);
		transform: scale(1.05);
	}

	.login-header {
		text-align: center;
		margin-bottom: 1.5rem;
	}

	.error-msg {
		color: #ff4444;
		font-size: 0.9rem;
		font-weight: bold;
		background: #ffebeb;
		padding: 0.5rem;
		border-radius: 8px;
		margin-top: 0.5rem;
	}

	/* Beri warna merah pada border jika salah */
	.input-error {
		border-color: #ff4444 !important;
	}

	/* Animasi shake sederhana saat error */
	@keyframes shake {
		0%,
		100% {
			transform: translateX(0);
		}
		25% {
			transform: translateX(-5px);
		}
		75% {
			transform: translateX(5px);
		}
	}

	.input-error:focus {
		animation: shake 0.2s ease-in-out 0s 2;
		box-shadow: 0 0 0 4px rgba(255, 68, 68, 0.1);
	}
</style>
