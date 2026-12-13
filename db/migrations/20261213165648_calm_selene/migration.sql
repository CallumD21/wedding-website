ALTER TABLE "guests_table" ALTER COLUMN "household_id" DROP DEFAULT;--> statement-breakpoint
DROP SEQUENCE "guests_table_household_id_seq";--> statement-breakpoint
ALTER TABLE "guests_table" ALTER COLUMN "household_id" SET DATA TYPE integer USING "household_id"::integer;--> statement-breakpoint
ALTER TABLE "session_table" ALTER COLUMN "user_id" DROP DEFAULT;--> statement-breakpoint
DROP SEQUENCE "session_table_user_id_seq";--> statement-breakpoint
ALTER TABLE "session_table" ALTER COLUMN "user_id" SET DATA TYPE integer USING "user_id"::integer;--> statement-breakpoint
ALTER TABLE "guests_table" ADD CONSTRAINT "guests_table_household_id_households_table_id_fkey" FOREIGN KEY ("household_id") REFERENCES "households_table"("id") ON DELETE CASCADE;--> statement-breakpoint
ALTER TABLE "session_table" ADD CONSTRAINT "session_table_user_id_users_table_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users_table"("id") ON DELETE CASCADE;