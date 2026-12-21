import * as z from "zod";
import {
  Vendor,
  VendorPayment,
  vendorStatusEnum,
  VendorType,
} from "@/db/schema";

const isBlankOr = (schema: z.ZodType) => (value: string) =>
  value === "" || schema.safeParse(value).success;

export const VendorFormSchema = z
  .object({
    name: z
      .string()
      .min(1, { error: "Name must not be empty." })
      .max(100, { error: "Name must be 100 characters or fewer." }),
    typeId: z.string().min(1, { error: "Select a type." }),
    status: z.enum(vendorStatusEnum.enumValues, { error: "Select a status." }),
    totalCost: z.string().refine(isBlankOr(z.coerce.number().min(0)), {
      error: "Total cost must be a number, 0 or more.",
    }),
    contactName: z
      .string()
      .max(100, { error: "Contact name must be 100 characters or fewer." }),
    email: z
      .string()
      .refine(isBlankOr(z.email()), { error: "Enter a valid email address." }),
    phoneNumber: z
      .string()
      .regex(/^\+?[0-9\s()-]*$/, {
        error: "Phone can only contain digits, spaces and + ( ) -",
      })
      .refine(
        (value) => {
          const digits = value.replace(/\D/g, "");
          return (
            digits.length === 0 || (digits.length >= 10 && digits.length <= 12)
          );
        },
        { error: "Enter a UK phone number (10 to 12 digits)." },
      ),
    website: z.string().refine(isBlankOr(z.url({ protocol: /^https?$/ })), {
      error: "Website must start with http:// or https://",
    }),
    notes: z
      .string()
      .max(1000, { error: "Notes must be 1000 characters or fewer." }),
  })
  .refine((data) => data.status !== "Booked" || data.totalCost !== "", {
    path: ["totalCost"],
    error: "Total cost is required once a vendor is booked.",
  });

export interface PaymentErrors {
  amount?: string[];
  dueDate?: string[];
  paidDate?: string[];
}

export interface PaymentFormState {
  success: boolean;
  addedPayments?: PaymentDetails[];
  errors?: PaymentErrors;
}

const dateString = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, { error: "Enter a valid date." });

export const PaymentFormSchema = z.object({
  amount: z
    .string()
    .regex(/^\d+(\.\d{1,2})?$/, {
      error: "Amount must be a number with at most 2 decimal places.",
    })
    .refine((value) => Number(value) > 0, {
      error: "Amount must be more than 0.",
    }),
  dueDate: dateString,
  paidDate: z.union([dateString, z.literal("")]),
});

export interface VendorErrors {
  name?: string[];
  typeId?: string[];
  status?: string[];
  totalCost?: string[];
  contactName?: string[];
  email?: string[];
  phoneNumber?: string[];
  website?: string[];
  notes?: string[];
}

export interface VendorFormState {
  success: boolean;
  errors?: VendorErrors;
}

export enum VendorStatus {
  CONSIDERING = "Considering",
  DISCUSSING = "Discussing",
  CONTACTED = "Contacted",
  BOOKED = "Booked",
  REJECTED = "Rejected",
}

export type VendorDetails = {
  name: string;
  typeId: number;
  status: VendorStatus;
  totalCost?: number;
  id: number;
  contactName?: string;
  email?: string;
  phoneNumber?: string;
  website?: string;
  notes?: string;
};

export const createVendorDetails = (vendor: Vendor): VendorDetails => {
  return {
    ...vendor,
    typeId: vendor.typeId,
    status: vendor.status as VendorStatus,
    totalCost: vendor.totalCost !== null ? vendor.totalCost / 100 : undefined,
    contactName: vendor.contactName ?? undefined,
    email: vendor.email ?? undefined,
    phoneNumber: vendor.phoneNumber ?? undefined,
    website: vendor.website ?? undefined,
    notes: vendor.notes ?? undefined,
  };
};

export type VendorTypeDetails = VendorType & {
  locked: boolean;
};

export type VendorsPageData = {
  types: VendorTypeDetails[];
  vendors: VendorDetails[];
};

export type VendorPageData = {
  types: VendorType[];
  vendor?: VendorDetails;
  payments?: PaymentDetails[];
};

export type PaymentDetails = {
  id: number;
  vendorId: number;
  amount: string;
  dueDate: string;
  paidDate?: string;
};

export const createPaymentDetails = (
  vendorPayment: VendorPayment,
): PaymentDetails => {
  return {
    ...vendorPayment,
    amount: (vendorPayment.amount / 100).toString(),
    paidDate: vendorPayment.paidDate ?? undefined,
  };
};
