import { aset, penggunaanAset } from "$lib/server/db/schema";
import type { PageServerLoad } from './$types'; 
import { db } from '$lib/server/db'; 
import { lte, gte, and } from 'drizzle-orm';
import { url } from "inspector/promises";


export const load: PageServerLoad = async ({ url }) => { 
// 1. Ambil parameter dari URL
    const tanggalParam = url.searchParams.get('tanggal');
    
    let whereClause = undefined;

    // 2. Jika ada filter tanggal, buat kondisi: 
    // tanggalMulai <= target DAN tanggalSelesai >= target
    if (tanggalParam) {
        const targetDate = new Date(tanggalParam);
        
        whereClause = and(
            lte(penggunaanAset.tanggalMulai, targetDate),
            gte(penggunaanAset.tanggalSelesai, targetDate)
        );
    }

    const penggunaanAsetList = await db.query.penggunaanAset.findMany({
        where: whereClause,
        with: {
            aset: true // Pastikan relasi aset di-load untuk mengambil Merk/Nama
        },
        orderBy: (penggunaanAset, { desc }) => [desc(penggunaanAset.tanggalMulai)]
    });

    return {
        operasionalAset: penggunaanAsetList,
        filterTanggal: tanggalParam // Kirim balik ke UI untuk label informasi
    };
};