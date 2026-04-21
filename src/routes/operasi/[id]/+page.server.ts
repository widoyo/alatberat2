// src/routes/p/[noLambung]/+page.server.ts
import { db } from '$lib/server/db';
import { aset, penggunaanAset } from '$lib/server/db/schema';
import { error, fail } from '@sveltejs/kit';
import { eq } from 'drizzle-orm';
import type { Actions } from './$types';

export const load = async ({ params, locals }) => {
    const penggunaan = await db.query.penggunaanAset.findFirst({
        where: eq(penggunaanAset.id, Number(params.id)),
        with: {
            aset: true,
        }
    })

    if (!penggunaan) throw error(404, "Penggunaan tidak ditemukan");

    return { penggunaan }; // Mode Admin: Data penuh
};

export const actions: Actions = {
    updateField: async ({ request }) => {
        const formData = await request.formData();
        const id = Number(formData.get('id'));
        const fieldName = formData.get('fieldName') as string;
        let value: any = formData.get('value');

        if (!id || !fieldName) return fail(400, { message: 'Data tidak lengkap' });

        console.log(`Updating ID ${id}, Field: ${fieldName}, New Value: ${value}`);
        // PENANGANAN KHUSUS UNTUK TANGGAL
        if (fieldName === 'tanggalMulai' || fieldName === 'tanggalSelesai') {
            if (!value) return fail(400, { message: 'Tanggal harus diisi' });

            // Konversi String "YYYY-MM-DD" -> Date Object -> Integer (Timestamp)
            const dateObj = new Date(value);

            if (isNaN(dateObj.getTime())) {
                return fail(400, { message: 'Format tanggal tidak valid' });
            }

            value = dateObj; // Inilah yang disimpan ke SQLite sebagai Integer
        }

        try {
            await db.update(penggunaanAset)
                .set({ [fieldName]: value }) // Menggunakan dynamic key
                .where(eq(penggunaanAset.id, id));

            return { success: true };
        } catch (err) {
            console.error(err);
            return fail(500, { message: 'Gagal update data' });
        }
    }
};
