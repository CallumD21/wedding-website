import { defineRelations } from "drizzle-orm";
import {
  pgTable,
  serial,
  text,
  timestamp,
  integer,
  date,
  pgEnum,
} from "drizzle-orm/pg-core";

export const usersTable = pgTable("users_table", {
  id: serial("id").primaryKey(),
  username: text("username").unique().notNull(),
  password: text("password").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type InsertUser = typeof usersTable.$inferInsert;
export type User = typeof usersTable.$inferSelect;

export const sessionTable = pgTable("session_table", {
  id: serial("id").primaryKey(),
  sessionKey: text("session_key").unique().notNull(),
  userId: integer("user_id").references(() => usersTable.id, {onDelete: "cascade"}).notNull(),
  expiryDate: timestamp("expiry_date").notNull(),
});

export type InsertSession = typeof sessionTable.$inferInsert;
export type Session = typeof sessionTable.$inferSelect;

export const householdsTable = pgTable("households_table", {
  id: serial("id").primaryKey(),
});

export type InsertHousehold = typeof householdsTable.$inferInsert;
export type Household = typeof householdsTable.$inferSelect;

export const guestsTable = pgTable("guests_table", {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  householdId: integer("household_id").references(() => householdsTable.id, {onDelete: "cascade"}).notNull(),
});

export type InsertGuest = typeof guestsTable.$inferInsert;
export type Guest = typeof guestsTable.$inferSelect;

export const vendorStatusEnum = pgEnum("vendor_status", [
  "Considering",
  "Contacted",
  "Discussing",
  "Booked",
  "Rejected",
]);

export const vendorsTable = pgTable("vendors_table", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  typeId: integer("type_id").references(() => vendorTypesTable.id, {onDelete: "restrict"}).notNull(),
  status: vendorStatusEnum().notNull(),
  totalCost: integer("total_cost"),
  contactName: text("contact_name"),
  email: text("email"),
  phoneNumber: text("phone_number"),
  website: text("website"),
  notes: text("notes"),
});

export type InsertVendor = typeof vendorsTable.$inferInsert;
export type Vendor = typeof vendorsTable.$inferSelect;

export const vendorTypesTable = pgTable("vendor_types_table", {
  id: serial("id").primaryKey(),
  name: text("name").unique().notNull(),
});

export type InsertVendorType = typeof vendorTypesTable.$inferInsert;
export type VendorType = typeof vendorTypesTable.$inferSelect;

export const vendorPaymentsTable = pgTable("vendor_payments_table", {
  id: serial("id").primaryKey(),
  vendorId: integer("vendor_id").references(() => vendorsTable.id, {onDelete: "cascade"}).notNull(),
  amount: integer("amount").notNull(),
  dueDate: date("due_date").notNull(),
  paidDate: date("paid_date"),
});

export type InsertVendorPayment = typeof vendorPaymentsTable.$inferInsert;
export type VendorPayment = typeof vendorPaymentsTable.$inferSelect;

export const relations = defineRelations(
  {
    usersTable,
    sessionTable,
    householdsTable,
    guestsTable,
    vendorsTable,
    vendorTypesTable,
    vendorPaymentsTable,
  },
  (r) => ({
    sessionTable: {
      user: r.one.usersTable({
        from: r.sessionTable.userId,
        to: r.usersTable.id,
      }),
    },
    usersTable: {
      sessions: r.many.sessionTable(),
    },
    guestsTable: {
      household: r.one.householdsTable({
        from: r.guestsTable.householdId,
        to: r.householdsTable.id,
      }),
    },
    householdsTable: {
      guests: r.many.guestsTable(),
    },
    vendorsTable: {
      type: r.one.vendorTypesTable({
        from: r.vendorsTable.typeId,
        to: r.vendorTypesTable.id,
      }),
      payments: r.many.vendorPaymentsTable()
    },
    vendorTypesTable: {
      vendors: r.many.vendorsTable(),
    },
    vendorPaymentsTable: {
      vendor: r.one.vendorsTable({
        from: r.vendorPaymentsTable.vendorId,
        to: r.vendorsTable.id,
      }),
    },
  }),
);
