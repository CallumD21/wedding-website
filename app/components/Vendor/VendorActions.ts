"use server";

import { createVendorType, getVendorTypes } from "@/app/lib/actions";
import { validateFunctionAccess } from "@/app/lib/dal";
import { VendorType } from "@/db/schema";

export const createType = validateFunctionAccess(
  async (name: string): Promise<VendorType[]> =>
    await createVendorType({ name }),
);

export const getTypes = validateFunctionAccess(
  async (): Promise<VendorType[]> => await getVendorTypes(),
);
