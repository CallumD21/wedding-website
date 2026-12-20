"use server";

import * as z from "zod";
import {
  createVendor,
  createVendorType,
  getVendors,
  getVendorTypes,
  updateVendorType,
} from "@/app/lib/actions";
import { validateFunctionAccess } from "@/app/lib/dal";
import {
  createVendorDetails,
  VendorFormSchema,
  VendorFormState,
  VendorPageData,
  VendorsPageData,
} from "@/app/lib/types/VendorTypes";
import { Vendor, VendorType } from "@/db/schema";

const getAllTypes = async (): Promise<VendorType[]> =>
  (await getVendorTypes()).sort((a, b) => a.id - b.id);
const getAllVendors = async (): Promise<Vendor[]> => await getVendors();

export const getVendorsPageData = validateFunctionAccess(
  async (): Promise<VendorsPageData> => {
    const results = await Promise.all([getAllTypes(), getAllVendors()]);
    const types = results[0];

    return {
      types: types,
      vendors: results[1].map((vendor) => createVendorDetails(vendor, types)),
    };
  },
);

export const getVendorPageData = validateFunctionAccess(
  async (): Promise<VendorPageData> => {
    const results = await getAllTypes();

    return {
      types: results,
    };
  },
);

export const createType = validateFunctionAccess(
  async (name: string): Promise<VendorType[]> =>
    await createVendorType({ name }),
);

export const updateType = validateFunctionAccess(
  async (id: number, name: string): Promise<VendorType[]> =>
    await updateVendorType({ id, name }),
);

export const submitVendor = validateFunctionAccess(
  async (formData: FormData): Promise<VendorFormState> => {
    const extractField = (key: string) =>
      String(formData.get(key) ?? "").trim();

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

    await createVendor({
      ...validatedVendor,
      typeId: Number(validatedVendor.typeId),
      totalCost:
        validatedVendor.totalCost === ""
          ? null
          : Math.round(Number(validatedVendor.totalCost) * 100),
    });

    return {
      success: true,
    };
  },
);
