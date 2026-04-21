import type { Cookies } from '@sveltejs/kit';
import { randomUUID } from 'node:crypto';
import { operator } from '$lib/server/db/schema';
import { eq, and, sql } from 'drizzle-orm';
import { db } from './db';

const COOKIE_NAME = 'op_auth';
const COOKIE_MAX_AGE = 20 * 60; // 20 minutes in seconds

// User database - in production, this would come from a real database
export const users = [
    { id: 4321, pin: '1234' },
    { id: 6789, pin: '9876' },
    { id: 2468, pin: '5678' },
    { id: 1357, pin: '4321' }
];

export async function setAuthSession(cookies: Cookies, userId: number): Promise<void> {
    // 1. Buat token acak
    const sessionToken = randomUUID();
    
    const midnight = new Date();
    midnight.setHours(24, 0, 0, 0); // Ini otomatis mengarah ke jam 00:00 besok

    const maxAgeInSeconds = Math.floor((midnight.getTime() - Date.now()) / 1000);

    await db.update(operator)
        .set({ 
            hashedSession: sessionToken,
            tokenExpiresAt: midnight
        })
        .where(eq(operator.id, userId));

    cookies.set(COOKIE_NAME, sessionToken, {
        path: '/',
        httpOnly: true,
        sameSite: 'strict',
        secure: process.env.NODE_ENV === 'production',
        maxAge: maxAgeInSeconds // Sesuaikan dengan sisa waktu hingga tengah malam
    });
}

export async function getAuthenticatedUser(cookies: Cookies): Promise<{} | null> {
    const token = cookies.get(COOKIE_NAME);
    console.log("getAuthenticatedUser: Retrieving authenticated user for token: ", token);
    if (!token) return null;
    
    const results = await db.select()
        .from(operator)
        .where(
            and(
                eq(operator.hashedSession, token),
                //eq(operator.status, 'aktif'),
                //sql`${operator.tokenExpiresAt} > ${new Date()}` // Cek masa berlaku
            )
        )
        .limit(1);
    console.log("Authenticated OP user query result: ", results);
    return results[0] || null;
}

export async function validatePinAndGetUser(pin: string): Promise<{} | null> {
    console.log("Validating PIN: ", pin);
    const user = await db.select()
        .from(operator)
        .where(eq(sql<string>`${operator.token}`, pin))
        .limit(1);
    return user[0] || null;
}

export function clearAuthCookie(cookies: Cookies): void {
    console.log("Clearing auth cookie: ", COOKIE_NAME);
    cookies.delete(COOKIE_NAME, { path: '/' });
}