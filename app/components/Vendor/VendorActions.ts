"use server";

import * as z from "zod";
import {
  createVendor,
  createVendorType,
  getVendorTypes,
  updateVendorType,
} from "@/app/lib/actions";
import { validateFunctionAccess } from "@/app/lib/dal";
import { VendorFormSchema, VendorFormState } from "@/app/lib/types/VendorTypes";
import { VendorType, vendorStatusEnum } from "@/db/schema";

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

export const submitVendor = validateFunctionAccess(
  async(formData: FormData): Promise<VendorFormState> => {
    const extractField = (key: string) => String(formData.get(key) ?? "").trim();

    const inputtedVendor = {
      name: extractField("name"),
      typeId: extractField("typeId"),
      status: extractField("status"),
      totalCost: extractField("totalCost"),
      contactName: extractField("contactName"),
      email: extractField("email"),
      phoneNumber: extractField("phoneNumber"),
      website: extractField("website"),
      notes: extractField("notes"),
    };

    const validatedFields = VendorFormSchema.safeParse(inputtedVendor);

  if (!validatedFields.success) {
    return {
      success: false,
      errors: z.flattenError(validatedFields.error).fieldErrors,
    };
  }

  const validatedVendor = validatedFields.data;

  createVendor({
    ...validatedVendor,
    typeId: Number(validatedVendor.typeId),
    totalCost: validatedVendor.totalCost === "" ? null : Math.round(Number(validatedVendor.totalCost) * 100),
  });

  return {
    success: true,
  };
  } 
);