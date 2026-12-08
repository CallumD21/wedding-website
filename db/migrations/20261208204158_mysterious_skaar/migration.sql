CREATE TABLE "guests_table" (
	"id" serial PRIMARY KEY,
	"first_name" text NOT NULL,
	"last_name" text NOT NULL,
	"household_id" serial
);
