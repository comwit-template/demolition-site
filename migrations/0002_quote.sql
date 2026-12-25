ALTER TABLE `inquiries` ADD `scope` text DEFAULT 'all' NOT NULL;--> statement-breakpoint
ALTER TABLE `inquiries` ADD `floor` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `inquiries` ADD `elevator` text;--> statement-breakpoint
ALTER TABLE `inquiries` ADD `wanted_date` text;--> statement-breakpoint
ALTER TABLE `inquiries` ADD `work_hours` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `inquiries` ADD `built` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `inquiries` ADD `asbestos_report` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `inquiries` ADD `message` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `inquiries` ADD `work_id` text;--> statement-breakpoint
ALTER TABLE `inquiries` ADD `visit_at` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `inquiries` ADD `memo` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `site_profile` ADD `sms` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `works` ADD `price` integer;--> statement-breakpoint
ALTER TABLE `works` ADD `floor` text DEFAULT '' NOT NULL;--> statement-breakpoint
ALTER TABLE `works` ADD `elevator` integer;--> statement-breakpoint
ALTER TABLE `works` ADD `scope` text DEFAULT 'all' NOT NULL;--> statement-breakpoint
ALTER TABLE `works` ADD `kept` text DEFAULT '[]' NOT NULL;--> statement-breakpoint
ALTER TABLE `works` ADD `cover` text;--> statement-breakpoint
ALTER TABLE `works` ADD `featured` integer DEFAULT false NOT NULL;--> statement-breakpoint
ALTER TABLE `works` ADD `sort` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
CREATE INDEX `works_sort_idx` ON `works` (`deleted_at`,`sort`,`created_at`);