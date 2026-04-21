import { aset, users, penggunaanAset, operator } from "$lib/server/db/schema";
import type { Actions, PageServerLoad } from './$types'; 
import * as auth from '$lib/server/auth';
import { db } from '$lib/server/db'; 
import { fail, redirect } from '@sveltejs/kit'; 
import { desc, eq, isNull, and } from 'drizzle-orm';


export const actions: Actions = {
	logout: async (event) => {
		if (!event.locals.session) {
			return fail(401);
		}

		await auth.invalidateSession(event.locals.session.id);
		auth.deleteSessionTokenCookie(event);

		return redirect(302, '/');
	}
};

export const load: PageServerLoad = async () => { 
    try {
        const allPenggunaan = await db.query.penggunaanAset.findMany({
            where: isNull(penggunaanAset.deletedAt),
        });

        return {
            asets: await db.select().from(aset).orderBy(desc(aset.id)).all(),
            penggunaan: allPenggunaan
        };
    } 
    catch (e) { 
        return { 
            asets: [],
            penggunaan: [],
            error: "Gagal memuat data" }; 
        } 
    };