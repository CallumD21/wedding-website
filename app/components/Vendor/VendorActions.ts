"use server";

import {
  createVendorType,
  getVendorTypes,
  updateVendorType,
} from "@/app/lib/actions";
import { validateFunctionAccess } from "@/app/lib/dal";
import { VendorType } from "@/db/schema";

export const createType = validateFunctionAccess(
  async (name: string): Promise<VendorType[]> =>
    await createVendorType({ name }),
);

export const updateType = validateFunctionAccess(
  async (id: number, name: string): Promise<VendorType[]> =>
    await updateVendorType({ id, name }),
);

export const getTypes = validateFunctionAccess(
  async (): Promise<VendorType[]> =>
    (await getVendorTypes()).sort((a, b) => a.id - b.id),
);
