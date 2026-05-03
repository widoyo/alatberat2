import { operator } from "$lib/server/db/schema";
import type { PageServerLoad } from './$types'; 
import { db } from '$lib/server/db'; 
import { sql, isNull } from 'drizzle-orm';


export const load: PageServerLoad = async () => { 
    try {

        const allOperator = await db.query.operator.findMany({
            where: isNull(operator.deletedAt),
            orderBy: operator.nama,
            extras: {
                lastActive: sql<string>`(
                    SELECT MAX(waktu_mulai) FROM aktifitas_alat
                    WHERE operator_id = ${operator.id}
                )`.as('last_active')
            }
        });

        return {
            operators: allOperator
        }; 
    } 
    catch (e) { 
        return { 
            operators: [],
            error: "Gagal memuat data" }; 
        } 
    };