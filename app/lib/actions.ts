import { asc, eq } from "drizzle-orm";
import { db } from "./db";
import {
  Guest,
  guestsTable,
  Household,
  householdsTable,
  InsertGuest,
  InsertHousehold,
  InsertSession,
  InsertUser,
  InsertVendor,
  InsertVendorPayment,
  InsertVendorType,
  Session,
  sessionTable,
  User,
  usersTable,
  Vendor,
  VendorPayment,
  vendorPaymentsTable,
  vendorsTable,
  VendorType,
  vendorTypesTable,
} from "../../db/schema";

export async function createUser(data: InsertUser): Promise<User[]> {
  return await db.insert(usersTable).values(data).returning();
}

export async function getUsers(username: User["username"]): Promise<User[]> {
  return db.select().from(usersTable).where(eq(usersTable.username, username));
}

export async function createSession(data: InsertSession) {
  await db.insert(sessionTable).values(data);
}

export async function deleteSession(sessionKey: Session["sessionKey"]) {
  await db.delete(sessionTable).where(eq(sessionTable.sessionKey, sessionKey));
}

export async function getSessions(
  sessionKey: Session["sessionKey"],
): Promise<Session[]> {
  return db
    .select()
    .from(sessionTable)
    .where(eq(sessionTable.sessionKey, sessionKey));
}

export async function createHousehold(
  data: InsertHousehold,
): Promise<Household[]> {
  return await db.insert(householdsTable).values(data).returning();
}

export async function createGuest(data: InsertGuest): Promise<Guest[]> {
  return await db.insert(guestsTable).values(data).returning();
}

export async function getGuests(): Promise<Guest[]> {
  return db.select().from(guestsTable);
}

export async function createVendorType(
  data: InsertVendorType,
): Promise<VendorType[]> {
  return await db.insert(vendorTypesTable).values(data).returning();
}

export async function updateVendorType(
  data: InsertVendorType,
): Promise<VendorType[]> {
  if (!data.id) return [];
  return await db
    .update(vendorTypesTable)
    .set({ name: data.name })
    .where(eq(vendorTypesTable.id, data.id))
    .returning();
}

export async function getVendorTypes(): Promise<VendorType[]> {
  return db.select().from(vendorTypesTable);
}

export async function createVendor(data: InsertVendor): Promise<Vendor[]> {
  return await db.insert(vendorsTable).values(data).returning();
}

export async function updateVendor(data: InsertVendor): Promise<Vendor[]> {
  if (!data.id) return [];
  return await db
    .update(vendorsTable)
    .set(data)
    .where(eq(vendorsTable.id, data.id))
    .returning();
}

export async function getVendors(): Promise<Vendor[]> {
  return db.select().from(vendorsTable);
}

export async function getVendor(vendorId: Vendor["id"]): Promise<Vendor[]> {
  return db.select().from(vendorsTable).where(eq(vendorsTable.id, vendorId));
}

export async function getVendorPayments(
  vendorId: Vendor["id"],
): Promise<VendorPayment[]> {
  return db
    .select()
    .from(vendorPaymentsTable)
    .where(eq(vendorPaymentsTable.vendorId, vendorId))
    .orderBy(asc(vendorPaymentsTable.dueDate), asc(vendorPaymentsTable.id));
}

export async function createVendorPayment(
  data: InsertVendorPayment,
): Promise<VendorPayment[]> {
  return await db.insert(vendorPaymentsTable).values(data).returning();
}

export async function updateVendorPayment(
  data: InsertVendorPayment,
): Promise<VendorPayment[]> {
  if (!data.id) return [];
  return await db
    .update(vendorPaymentsTable)
    .set(data)
    .where(eq(vendorPaymentsTable.id, data.id))
    .returning();
}
