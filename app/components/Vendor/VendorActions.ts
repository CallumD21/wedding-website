"use server";

import { createVendorType, getVendorTypes } from "@/app/lib/actions";
import { VendorType } from "@/db/schema";

export async function createType(name: string): Promise<VendorType[]> {
  return await createVendorType({ name });
}

export async function getTypes(): Promise<VendorType[]> {
  return await getVendorTypes();
}
