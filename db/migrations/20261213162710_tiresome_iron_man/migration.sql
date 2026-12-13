CREATE TYPE "vendor_status" AS ENUM('considering', 'contacted', 'booked', 'rejected');--> statement-breakpoint
CREATE TABLE "vendor_payments_table" (
	"id" serial PRIMARY KEY,
	"vendor_id" integer NOT NULL,
	"amount" integer NOT NULL,
	"due_date" date NOT NULL,
	"paid_date" date
);
--> statement-breakpoint
CREATE TABLE "vendor_types_table" (
	"id" serial PRIMARY KEY,
	"name" text NOT NULL UNIQUE
);
--> statement-breakpoint
CREATE TABLE "vendors_table" (
	"id" serial PRIMARY KEY,
	"name" text NOT NULL,
	"type_id" integer NOT NULL,
	"status" "vendor_status" NOT NULL,
	"total_cost" integer,
	"contact_name" text,
	"email" text,
	"phone_number" text,
	"website" text,
	"notes" text
);
--> statement-breakpoint
ALTER TABLE "vendor_payments_table" ADD CONSTRAINT "vendor_payments_table_vendor_id_vendors_table_id_fkey" FOREIGN KEY ("vendor_id") REFERENCES "vendors_table"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "vendors_table" ADD CONSTRAINT "vendors_table_type_id_vendor_types_table_id_fkey" FOREIGN KEY ("type_id") REFERENCES "vendor_types_table"("id") ON DELETE RESTRICT;