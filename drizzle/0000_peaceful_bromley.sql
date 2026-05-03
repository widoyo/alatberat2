CREATE TABLE `aktifitas_alat` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`aset_id` integer,
	`waktu_mulai` integer NOT NULL,
	`waktu_selesai` integer,
	`akhir_hm` real,
	`operator_id` integer NOT NULL,
	`deskripsi_aktifitas` text,
	`indikasi_masalah` integer DEFAULT (FALSE),
	`catatan_masalah` text,
	`created_at` integer DEFAULT (strftime('%s', 'now')),
	`deleted_at` integer,
	FOREIGN KEY (`aset_id`) REFERENCES `aset`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`operator_id`) REFERENCES `operator`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `idx_aset_id` ON `aktifitas_alat` (`aset_id`);--> statement-breakpoint
CREATE INDEX `idx_aktifitas_alat_deleted` ON `aktifitas_alat` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `aset` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`nama` text NOT NULL,
	`nup` text NOT NULL,
	`kategori_aset` text NOT NULL,
	`deskripsi` text,
	`nilai_perolehan` integer,
	`tahun_perolehan` integer,
	`merk` text,
	`tipe` text,
	`no_lambung` text,
	`no_mesin` text,
	`no_rangka` text,
	`penanggung_jawab` text,
	`vol_bahanbakar` real,
	`work_hour` real,
	`tahun_pembuatan` integer,
	`lokasi` text,
	`kondisi` text DEFAULT 'baik' NOT NULL,
	`created_at` integer DEFAULT (strftime('%s', 'now')),
	`created_by` integer,
	`deleted_at` integer,
	`operator_id` integer,
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`operator_id`) REFERENCES `operator`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `idx_aset_kategori` ON `aset` (`kategori_aset`);--> statement-breakpoint
CREATE INDEX `idx_aset_deleted` ON `aset` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `bahan_bakar` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`aset_id` integer,
	`tanggal_pengisian` integer DEFAULT (strftime('%s', 'now')) NOT NULL,
	`jumlah_liter` numeric NOT NULL,
	`biaya` numeric,
	`lokasi_pengisian` text,
	`catatan` text,
	`created_at` integer DEFAULT (strftime('%s', 'now')),
	`created_by` integer,
	`deleted_at` integer,
	FOREIGN KEY (`aset_id`) REFERENCES `aset`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `idx_aset_id_bahan_bakar` ON `bahan_bakar` (`aset_id`);--> statement-breakpoint
CREATE INDEX `idx_bahan_bakar_deleted` ON `bahan_bakar` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `biaya_operasional` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`aset_id` integer,
	`tanggal` integer NOT NULL,
	`jenis_biaya` text NOT NULL,
	`jumlah` numeric NOT NULL,
	`catatan` text,
	`created_at` integer DEFAULT (strftime('%s', 'now')),
	`created_by` integer,
	`deleted_at` integer,
	FOREIGN KEY (`aset_id`) REFERENCES `aset`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `idx_tanggal_biaya` ON `biaya_operasional` (`tanggal`);--> statement-breakpoint
CREATE INDEX `idx_jenis_biaya` ON `biaya_operasional` (`jenis_biaya`);--> statement-breakpoint
CREATE INDEX `idx_aset_id_biaya_operasional` ON `biaya_operasional` (`aset_id`);--> statement-breakpoint
CREATE INDEX `idx_biaya_operasional_deleted` ON `biaya_operasional` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `dokumentasi_aset` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`aset_id` integer,
	`tanggal_upload` integer DEFAULT (strftime('%s', 'now')) NOT NULL,
	`file_path` text NOT NULL,
	`catatan` text,
	`created_at` integer DEFAULT (strftime('%s', 'now')),
	`created_by` integer,
	`deleted_at` integer,
	FOREIGN KEY (`aset_id`) REFERENCES `aset`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `idx_tanggal_upload` ON `dokumentasi_aset` (`tanggal_upload`);--> statement-breakpoint
CREATE INDEX `idx_aset_id_dokumentasi` ON `dokumentasi_aset` (`aset_id`);--> statement-breakpoint
CREATE INDEX `idx_dokumentasi_aset_deleted` ON `dokumentasi_aset` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `kendala_aset` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`aset_id` integer,
	`tanggal` integer NOT NULL,
	`deskripsi` text NOT NULL,
	`operator_id` integer NOT NULL,
	`created_at` integer DEFAULT (strftime('%s', 'now')),
	`created_by` integer,
	`deleted_at` integer,
	FOREIGN KEY (`aset_id`) REFERENCES `aset`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`operator_id`) REFERENCES `operator`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `idx_aset_id_kendala` ON `kendala_aset` (`aset_id`);--> statement-breakpoint
CREATE INDEX `idx_kendala_aset_deleted` ON `kendala_aset` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `operator` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`nama` text NOT NULL,
	`nickname` text,
	`is_balai` integer DEFAULT 0 NOT NULL,
	`lisensi` text,
	`whatsapp` text,
	`status` text DEFAULT 'aktif' NOT NULL,
	`token` text,
	`hashed_session` text,
	`token_expires_at` integer,
	`deleted_at` integer
);
--> statement-breakpoint
CREATE UNIQUE INDEX `operator_token_unique` ON `operator` (`token`);--> statement-breakpoint
CREATE INDEX `idx_operator_nama` ON `operator` (`nama`);--> statement-breakpoint
CREATE INDEX `idx_operator_deleted` ON `operator` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `pemeliharaan_alat` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`aset_id` integer,
	`tanggal` integer NOT NULL,
	`jenis_pemeliharaan` text NOT NULL,
	`deskripsi_pekerjaan` text,
	`teknisi_nama` text,
	`biaya` numeric,
	`catatan` text,
	`created_at` integer DEFAULT (strftime('%s', 'now')),
	`created_by` integer,
	`deleted_at` integer,
	FOREIGN KEY (`aset_id`) REFERENCES `aset`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `idx_tanggal_pemeliharaan` ON `pemeliharaan_alat` (`tanggal`);--> statement-breakpoint
CREATE INDEX `idx_jenis_pemeliharaan` ON `pemeliharaan_alat` (`jenis_pemeliharaan`);--> statement-breakpoint
CREATE INDEX `idx_aset_id_pemeliharaan` ON `pemeliharaan_alat` (`aset_id`);--> statement-breakpoint
CREATE INDEX `idx_pemeliharaan_alat_deleted` ON `pemeliharaan_alat` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `penggunaan_aset` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`aset_id` integer NOT NULL,
	`pengguna` text NOT NULL,
	`lokasi` text,
	`pic_pengguna` text NOT NULL,
	`operator_id` integer NOT NULL,
	`proyek` text,
	`penggunaan_intern` integer DEFAULT (TRUE),
	`tanggal_mulai` integer DEFAULT (strftime('%s', 'now')) NOT NULL,
	`estimasi_selesai` integer DEFAULT (NULL),
	`tanggal_selesai` integer,
	`created_at` integer DEFAULT (strftime('%s', 'now')),
	`created_by` integer,
	`deleted_at` integer,
	FOREIGN KEY (`aset_id`) REFERENCES `aset`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`operator_id`) REFERENCES `operator`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE INDEX `idx_pengguna` ON `penggunaan_aset` (`pengguna`);--> statement-breakpoint
CREATE INDEX `idx_penggunaan_alat_deleted` ON `penggunaan_aset` (`deleted_at`);--> statement-breakpoint
CREATE TABLE `session` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` integer,
	`expires_at` integer NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `unit_org` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`nama` text NOT NULL,
	`lokasi_unit` text,
	`induk` integer,
	FOREIGN KEY (`induk`) REFERENCES `unit_org`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `users` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`username` text NOT NULL,
	`password_hash` text NOT NULL,
	`role` text NOT NULL,
	`hp` text,
	`unit_org_id` integer,
	`last_login` integer
);
