import { db } from '$lib/server/db';
import { operator, aktifitasAlat } from '$lib/server/db/schema';
import { eq, and, gt } from 'drizzle-orm';
import { fail, redirect } from '@sveltejs/kit';
import * as op_auth from '$lib/server/pin_auth';

async function createHash(text: string) {
    const data = new TextEncoder().encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer))
        .map(b => b.toString(16).padStart(2, '0')).join('');
}

export const load = async ({ cookies, request }) => {
    console.log("Loading OP page. Checking authentication...");
    const userOperator = await op_auth.getAuthenticatedUser(cookies);
    if (!userOperator) {
        return { authenticated: false };
    }

    const selectedUnitId = cookies.get('selected_unit_id');

    // Verifikasi Session ke Database
    const user = await db.query.operator.findFirst({
        where: and(
            eq(operator.hashedSession, userOperator.hashedSession),
            // Cek apakah belum melewati jam 24:00 hari ini
            gt(operator.tokenExpiresAt, new Date())
        ),
        with: { aset: true } // Ambil data aset terkait untuk dashboard
        
    })
    

    if (!user) return { authenticated: false };

    return { 
        operator: { nama: user.nama, wa: user.whatsapp, aset: user.aset },
        authenticated: true,
        profile: { nama: user.nama, panggilan: user.panggilan },
        selectedUnitId: selectedUnitId
    };
};

export const actions = {
    entry: async ({ request, cookies }) => {
        const op = await op_auth.getAuthenticatedUser(cookies);
        if (!op) return fail(401, { message: 'Sesi berakhir, silakan login ulang' });

        const activeUnitId = cookies.get('selected_unit_id');
        if (!activeUnitId) return fail(400, { message: 'Unit belum dipilih' });

        const data = await request.formData();
        
        // Ambil data dari form
        const deskripsi = data.get('deskripsiAktifitas') as string;
        const masalah = data.get('catatanMasalah') as string;
        const hm = data.get('akhirHm') as string;

        try {
            await db.insert(aktifitasAlat).values({
                asetId: parseInt(activeUnitId),
                operatorId: op.id,
                waktuMulai: Math.floor(Date.now() / 1000), // Mulai saat tombol ditekan
                akhirHm: hm ? parseFloat(hm) : null,
                deskripsiAktifitas: deskripsi || null,
                catatanMasalah: masalah || null,
            });

            return { success: true, message: 'Aktivitas berhasil dicatat' };
        } catch (error) {
            console.error(error);
            return fail(500, { message: 'Gagal menyimpan data ke database' });
        }
    },
    pilihUnit: async ({ request, cookies }) => {
        const data = await request.formData();
        const id = data.get('unitId');
        
        // Expire jam 12 malam
        const midnight = new Date();
        midnight.setHours(24, 0, 0, 0);
        const maxAge = Math.floor((midnight.getTime() - Date.now()) / 1000);

        cookies.set('selected_unit_id', id, { path: '/', maxAge });
    },
    
    clearUnit: async ({ cookies }) => {
        cookies.delete('selected_unit_id', { path: '/' });
    },
    login: async ({ request, cookies }) => {
        console.log("actions.login: Attempting login...");
        const data = await request.formData();
        const inputPin = data.get('pin') as string; // Contoh: "56781"
        const userAgent = request.headers.get('user-agent') || '';

        const auth_op = await op_auth.validatePinAndGetUser(inputPin);
        // Query: Cari 4 digit terakhir WA + 1 digit Token
        if (!auth_op) {
            return fail(401, { message: 'PIN salah atau akses ditolak' });
        }
        console.log("PIN valid. Setting auth session for OP ID:", auth_op);
        op_auth.setAuthSession(cookies, auth_op.id);

        return { authenticated: true, success: true };
    },

    logout: async ({ cookies }) => {
        op_auth.clearAuthCookie(cookies);
        throw redirect(303, '/op');
    }
};