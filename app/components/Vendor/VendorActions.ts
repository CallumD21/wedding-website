"use server";

import * as z from "zod";
import {
  createVendor,
  createVendorPayment,
  createVendorType,
  getVendor,
  getVendorPayments,
  getVendors,
  getVendorTypes,
  updateVendor,
  updateVendorPayment,
  updateVendorType,
} from "@/app/lib/actions";
import { validateFunctionAccess } from "@/app/lib/dal";
import {
  createPaymentDetails,
  createVendorDetails,
  PaymentDetails,
  PaymentFormSchema,
  PaymentFormState,
  VendorDetails,
  VendorFormSchema,
  VendorFormState,
  VendorPageData,
  VendorsPageData,
  VendorStatus,
} from "@/app/lib/types/VendorTypes";
import { Vendor, VendorPayment, VendorType } from "@/db/schema";

const getAllTypes = async (): Promise<VendorType[]> =>
  (await getVendorTypes()).sort((a, b) => a.id - b.id);
const getAllVendors = async (): Promise<Vendor[]> => await getVendors();

export const getVendorsPageData = validateFunctionAccess(
  async (): Promise<VendorsPageData> => {
    const results = await Promise.all([getAllTypes(), getAllVendors()]);
    const types = results[0];
    const vendors = results[1].map((vendor) => createVendorDetails(vendor));

    return {
      types: types.map((type) => {
        const locked =
          vendors.find(
            (vendor) =>
              vendor.typeId === type.id &&
              vendor.status === VendorStatus.BOOKED,
          ) !== undefined;
        return {
          ...type,
          locked,
        };
      }),
      vendors,
    };
  },
);

export const getVendorPageData = validateFunctionAccess(
  async (id?: string): Promise<VendorPageData> => {
    const types = await getAllTypes();
    let vendor: VendorDetails | undefined;
    let payments: PaymentDetails[] | undefined;

    const vendorId = Number(id);
    if (!isNaN(vendorId)) {
      const vendors = await getVendor(vendorId);
      vendor = vendors.length > 0 ? createVendorDetails(vendors[0]) : undefined;
      payments = (await getVendorPayments(vendorId)).map((payment) =>
        createPaymentDetails(payment),
      );
    }

    return {
      types,
      vendor,
      payments,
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

const extractField = (value?: string) => String(value ?? "").trim();

export const submitVendor = validateFunctionAccess(
  async (
    vendorDetails: Partial<VendorDetails>,
    vendorId?: number,
  ): Promise<VendorFormState> => {
    const inputtedVendor = {
      name: extractField(vendorDetails.name),
      typeId: extractField(vendorDetails.typeId?.toString()),
      status: extractField(vendorDetails.status),
      totalCost: extractField(vendorDetails.totalCost?.toString()),
      contactName: extractField(vendorDetails.contactName),
      email: extractField(vendorDetails.email),
      phoneNumber: extractField(vendorDetails.phoneNumber),
      website: extractField(vendorDetails.website),
      notes: extractField(vendorDetails.notes),
    };

    const validatedFields = VendorFormSchema.safeParse(inputtedVendor);

    if (!validatedFields.success) {
      return {
        success: false,
        errors: z.flattenError(validatedFields.error).fieldErrors,
      };
    }

    const validatedVendor = validatedFields.data;

    const vendor = {
      ...validatedVendor,
      typeId: Number(validatedVendor.typeId),
      totalCost:
        validatedVendor.totalCost === ""
          ? null
          : Math.round(Number(validatedVendor.totalCost) * 100),
    };

    if (vendorId !== undefined) {
      await updateVendor({
        ...vendor,
        id: vendorId,
      });
    } else {
      await createVendor(vendor);
    }

    return {
      success: true,
    };
  },
);

export const submitPayment = validateFunctionAccess(
  async (
    paymentDetails: Partial<PaymentDetails>,
  ): Promise<PaymentFormState> => {
    const inputtedPayment = {
      amount: extractField(paymentDetails.amount),
      dueDate: extractField(paymentDetails.dueDate),
      paidDate: extractField(paymentDetails.paidDate),
    };

    const validatedFields = PaymentFormSchema.safeParse(inputtedPayment);

    if (!validatedFields.success || !paymentDetails.vendorId) {
      return {
        success: false,
        errors: !validatedFields.success
          ? z.flattenError(validatedFields.error).fieldErrors
          : undefined,
      };
    }

    const validatedPayment = validatedFields.data;

    const payment = {
      ...validatedPayment,
      id: paymentDetails.id,
      vendorId: paymentDetails.vendorId,
      amount: Math.round(Number(validatedPayment.amount) * 100),
      paidDate: validatedPayment.paidDate || null,
    };

    let addedPayments: VendorPayment[];

    if (payment.id !== undefined) {
      addedPayments = await updateVendorPayment(payment);
    } else {
      addedPayments = await createVendorPayment(payment);
    }

    return {
      success: true,
      addedPayments: addedPayments.map((payment) =>
        createPaymentDetails(payment),
      ),
    };
  },
);
