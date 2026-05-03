<script lang="ts">
    import { enhance } from '$app/forms';
    let { 
        showPassword = $bindable(), 
        showStatus = $bindable(), 
        selectedUser 
    } = $props();

    let passwordDialog: HTMLDialogElement | null = $state(null);
    let statusDialog: HTMLDialogElement | null = $state(null);

    $effect(() => {
        if (showPassword) passwordDialog?.showModal();
        else passwordDialog?.close();
        if (showStatus) statusDialog?.showModal();
        else statusDialog?.close();
    });
</script>

<!-- Modal Set Password -->
<dialog bind:this={passwordDialog} class="modal" onclose={() => showPassword = false}>
    <form method="POST" action="?/setPassword" class="modal-box" use:enhance={() => {
        return async ({ result, update }) => {
            if (result.type === 'success') showPassword = false;
            await update();
        };
    }}>
        <h3 class="text-lg font-bold">Set Password: {selectedUser?.username}</h3>
        <input type="hidden" name="id" value={selectedUser?.id} />
        <fieldset class="fieldset mt-4">
            <legend class="fieldset-legend">Password Baru</legend>
            <input type="password" name="password" class="input w-full" required />
        </fieldset>
        <div class="modal-action">
            <button type="button" class="btn" onclick={() => showPassword = false}>Batal</button>
            <button type="submit" class="btn btn-primary">Simpan Password</button>
        </div>
    </form>
</dialog>

<!-- Modal Set Status -->
<dialog bind:this={statusDialog} class="modal" onclose={() => showStatus = false}>
    <form method="POST" action="?/setStatus" class="modal-box" use:enhance={() => {
        return async ({ result, update }) => {
            if (result.type === 'success') showStatus = false;
            await update();
        };
    }}>
        <h3 class="text-lg font-bold">Ubah Status User</h3>
        <p class="py-4">Ubah status <b>{selectedUser?.username}</b> menjadi 
            {selectedUser?.isActive ? 'Non-Aktif' : 'Aktif'}?</p>
        <input type="hidden" name="id" value={selectedUser?.id} />
        <input type="hidden" name="currentStatus" value={selectedUser?.isActive} />
        <div class="modal-action">
            <button type="button" class="btn" onclick={() => showStatus = false}>Batal</button>
            <button type="submit" class="btn {selectedUser?.isActive ? 'btn-error' : 'btn-success'}">
                Konfirmasi
            </button>
        </div>
    </form>
</dialog>