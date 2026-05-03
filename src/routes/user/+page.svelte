<script lang="ts">
    import { page } from '$app/state';
    import UserModals from './UserModals.svelte';
    import Key from 'phosphor-svelte/lib/Key';
    import Power from 'phosphor-svelte/lib/Power';

    let { data } = $props();
    const currentUser = $derived(page.data.user);

    let showPasswordModal = $state(false);
    let showStatusModal = $state(false);
    let selectedUser = $state(null);

    function pemicuPassword(u: any) {
        selectedUser = u;
        showPasswordModal = true;
    }

    function pemicuStatus(u: any) {
        selectedUser = u;
        showStatusModal = true;
    }
</script>

<h1 class="text-2xl font-bold mb-6">Manajemen User</h1>

<div class="overflow-x-auto bg-base-100 rounded-lg border border-base-200">
    <table class="table w-full">
        <thead>
            <tr class="bg-base-200">
                <th>Username</th>
                <th>Status</th>
                <th class="text-right">Aksi</th>
            </tr>
        </thead>
        <tbody>
            {#each data.users as u}
                <tr class="hover">
                    <td>{u.username}</td>
                    <td>
                        <span class="badge {u.isActive ? 'badge-success' : 'badge-ghost'}">
                            {u.isActive ? 'Aktif' : 'Non-Aktif'}
                        </span>
                    </td>
                    <td class="text-right flex justify-end gap-2">
                        <!-- Cek: Hanya admin atau pemilik akun -->
                        {#if currentUser?.username === 'admin' || currentUser?.id === u.id}
                            <button onclick={() => pemicuPassword(u)} class="btn btn-sm btn-ghost">
                                <Key size={16} /> Password
                            </button>
                        {/if}

                        <!-- Cek: Hanya admin yang bisa ganti status -->
                        {#if currentUser?.username === 'admin'}
                            <button onclick={() => pemicuStatus(u)} class="btn btn-sm btn-ghost {u.isActive ? 'text-error' : 'text-success'}">
                                <Power size={16} />
                            </button>
                        {/if}
                    </td>
                </tr>
            {/each}
        </tbody>
    </table>
</div>

<UserModals 
    bind:showPassword={showPasswordModal} 
    bind:showStatus={showStatusModal} 
    {selectedUser} 
/>