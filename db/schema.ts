import { defineRelations } from 'drizzle-orm';
import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const usersTable = pgTable('users_table', {
  id: serial("id").primaryKey(),
  username: text("username").unique().notNull(),
  password: text("password").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type InsertUser = typeof usersTable.$inferInsert;
export type User = typeof usersTable.$inferSelect;

export const sessionTable = pgTable('session_table', {
  id: serial("id").primaryKey(),
  sessionKey: text("session_key").unique().notNull(),
  userId: serial("user_id").notNull(),
  expiryDate: timestamp("expiry_date").notNull(),
});

export type InsertSession = typeof sessionTable.$inferInsert;
export type Session = typeof sessionTable.$inferSelect;

export const householdsTable = pgTable('households_table', {
  id: serial("id").primaryKey(),
});

export type InsertHousehold = typeof householdsTable.$inferInsert;
export type Household = typeof householdsTable.$inferSelect;

export const guestsTable = pgTable('guests_table', {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  householdId: serial("household_id").notNull(),
});

export type InsertGuest = typeof guestsTable.$inferInsert;
export type Guest = typeof guestsTable.$inferSelect;

export const relations = defineRelations({ usersTable, sessionTable, householdsTable, guestsTable }, (r) => ({
  sessionTable: {
    session: r.one.usersTable({
      from: r.sessionTable.userId,
      to: r.usersTable.id,
    }),
  },
  users: {
    sessions: r.many.sessionTable(),
  },
  guestsTable: {
    guest: r.one.householdsTable({
      from: r.guestsTable.householdId,
      to: r.householdsTable.id,
    }),
  },
  households: {
    guest: r.many.guestsTable(),
  },
}));