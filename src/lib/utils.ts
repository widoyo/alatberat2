/**
 * UTILS REGISTRY:
 * 1. toSeconds       - Date -> Unix Sec
 * 2. toDate          - Unix Sec -> Date
 * 3. toLocalId       - Date -> "YYYY-MM-DD"
 * 4. hitungSelisihHari - Kalkulasi hari (auto-detect sec/ms)
 * 5. getCountForDate   - Filter alat aktif per tanggal
 * 6. getHeatmapClass   - Warna Heatmap (DaisyUI)
 */


// Mengubah Date JS ke Detik (untuk simpan ke DB)
export const toSeconds = (date: Date | null) => date ? Math.floor(date.getTime() / 1000) : null;

// Mengubah Detik ke Date JS (untuk tampil di UI)
export const toDate = (seconds: number | null) => seconds ? new Date(seconds * 1000) : null;

// Fungsi untuk menghitung jumlah alat aktif pada tanggal tertentu
export function getCountForDate(target: Date, list: any[]) {
    const t = target.getTime();
    return list.filter(item => {
        const s = new Date(item.tanggalMulai).getTime();
        const e = new Date(item.tanggalSelesai).getTime();
        return t >= s && t <= e;
    }).length;
}

// Pemetaan jumlah ke class warna daisyUI (semakin banyak, semakin pekat)
export function getHeatmapClass(count: number) {
    if (count === 0) return 'bg-base-200 opacity-50'; // Kosong
    if (count === 1) return 'bg-emerald-200 text-emerald-900';
    if (count === 2) return 'bg-emerald-400 text-white';
    if (count === 3) return 'bg-emerald-600 text-white';
    return 'bg-emerald-800 text-white'; // 4 atau lebih alat (Sangat pekat)
}

export function toLocalId(date: Date) {
    if (!date) return '';
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
}

/**
 * Menghitung selisih hari antara dua Unix timestamp
 * @param start Unix timestamp awal (dalam detik atau milidetik)
 * @param end Unix timestamp akhir (dalam detik atau milidetik)
 */
export function hitungSelisihHari(start: number, end: number): number {
    // Jika angka lebih dari 11 digit, kita asumsikan milidetik
    const s = start > 100_000_000_000 ? start / 1000 : start;
    const e = end > 100_000_000_000 ? end / 1000 : end;

    const diffInSeconds = Math.abs(e - s);
    
    // 86400 adalah jumlah detik dalam 1 hari
    return Math.floor(diffInSeconds / 86400);
}

/**
 * 
 * @param timestamp 
 * @returns Date object
 */
export function getMonthYear(timestamp: number): number {
    const s = timestamp > 100_000_000_000 ? timestamp / 1000 : timestamp;
    const d = new Date(s);
    // Mengembalikan objek baru dengan tanggal 1, bulan, dan tahun yang sama
    return new Date(d.getFullYear(), d.getMonth(), 1).getTime();
}