import { fail, type Actions } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import { users } from '$lib/server/db/schema';
import { hash } from "@node-rs/argon2";
import { db } from '$lib/server/db';
import { asc } from 'drizzle-orm';


export const load = async ({ locals }) => {
    // Keamanan dasar: Pastikan user sudah login
    if (!locals.user) {
        return {
            users: []
        };
    }

    // Mengambil semua user, diurutkan berdasarkan username agar rapi
    const allUsers = await db.select({
        id: users.id,
        username: users.username,
        isActive: users.role
        // Jangan select field 'password' untuk dikirim ke frontend!
    })
    .from(users)
    .orderBy(asc(users.username));

    return {
        users: allUsers
    };
};

export const actions: Actions = {
    setPassword: async ({ request, locals }) => {
        const data = await request.formData();
        const id = Number(data.get('id'));
        const newPassword = data.get('password') as string;

        // Proteksi Server-side: Hanya admin atau dirinya sendiri
        if (!locals.user || (locals.user.username !== 'admin' && locals.user.id !== id)) {
            return fail(403, { message: 'Tidak diizinkan' });
        }

        const hashedPassword = await hash(newPassword);
        await db.update(users).set({ password: hashedPassword }).where(eq(users.id, id));
        return { success: true };
    },

    setStatus: async ({ request, locals }) => {
        // Proteksi: Hanya admin yang boleh ganti status
        if (!locals.user || locals.user.username !== 'admin') {
            return fail(403, { message: 'Hanya admin yang boleh mengubah status' });
        }

        const data = await request.formData();
        const id = Number(data.get('id'));
        const currentStatus = data.get('currentStatus') === 'true';

        await db.update(users).set({ isActive: !currentStatus }).where(eq(users.id, id));
        return { success: true };
    }
};