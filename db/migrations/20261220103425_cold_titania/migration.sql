ALTER TABLE "vendors_table" ALTER COLUMN "status" SET DATA TYPE text;--> statement-breakpoint
DROP TYPE "vendor_status";--> statement-breakpoint
CREATE TYPE "vendor_status" AS ENUM('Considering', 'Contacted', 'Booked', 'Rejected');--> statement-breakpoint
ALTER TABLE "vendors_table" ALTER COLUMN "status" SET DATA TYPE "vendor_status" USING "status"::"vendor_status";