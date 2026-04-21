import { operator } from "$lib/server/db/schema";
import type { PageServerLoad } from './$types'; 
import { db } from '$lib/server/db'; 
import { desc, isNull } from 'drizzle-orm';


export const load: PageServerLoad = async () => { 
    try {

        const allOperator = await db.query.operator.findMany({
            where: isNull(operator.deletedAt),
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