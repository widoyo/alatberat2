// src/lib/server/db/relations.ts
import { relations } from 'drizzle-orm';
import * as table from './schema';

export const penggunaanAsetRelations = relations(table.penggunaanAset, ({ one }) => ({
    aset: one(table.aset, {
        fields: [table.penggunaanAset.asetId],
        references: [table.aset.id],
    }),
    operator: one(table.operator, {
        fields: [table.penggunaanAset.operatorId],
        references: [table.operator.id],
    })
}));

export const bahanbakarRelations = relations(table.bahanBakar, ({ one }) => ({
    aset: one(table.aset, {
        fields: [table.bahanBakar.asetId],
        references: [table.aset.id],
    }),
}));

export const pemeliharaanRelations = relations(table.pemeliharaanAlat, ({ one }) => ({
    aset: one(table.aset, {
        fields: [table.pemeliharaanAlat.asetId],
        references: [table.aset.id],
    }),
}));

export const asetUsageRelations = relations(table.aset, ({ many }) => ({
    penggunaan: many(table.penggunaanAset),
    bahanbakar: many(table.bahanBakar),
    pemeliharaan: many(table.pemeliharaanAlat),
}));

export const operatorAktifitasRelations = relations(table.operator, ({ many }) => ({
    aktifitas: many(table.aktifitasAlat),
}));

export const aktifitasAlatRelations = relations(table.aktifitasAlat, ({ one }) => ({
    operator: one(table.operator, {
        fields: [table.aktifitasAlat.operatorId],
        references: [table.operator.id],
    }),
}));

export const asetRelations = relations(table.aset, ({ many, one }) => ({
    penggunaan: many(table.penggunaanAset),
    bahanBakar: many(table.bahanBakar),
    pemeliharaan: many(table.pemeliharaanAlat),
    aktifitas: many(table.aktifitasAlat),
    // Jika aset punya satu operator penanggung jawab tetap
    operatorPJ: one(table.operator, {
        fields: [table.aset.operatorId],
        references: [table.operator.id],
    })
}));

export const operatorRelations = relations(table.operator, ({ many }) => ({
    penggunaan: many(table.penggunaanAset),
    aktifitas: many(table.aktifitasAlat),
    aset: many(table.aset),
}));