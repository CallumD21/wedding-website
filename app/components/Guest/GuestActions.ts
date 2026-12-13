"use server";

import { createGuest, createHousehold, getGuests } from "@/app/lib/actions";
import { validateFunctionAccess } from "@/app/lib/dal";
import { GuestDetails, HouseholdDetails } from "@/app/lib/types/GuestTypes";

export const getAllGuests = validateFunctionAccess(
  async (): Promise<GuestDetails[]> => {
    const guests = await getGuests();
    guests.sort((a, b) => a.householdId - b.householdId);
    return guests.map((guest) => ({
      householdNumber: guest.householdId,
      firstName: guest.firstName,
      lastName: guest.lastName,
    }));
  },
);

export const addHouseholds = validateFunctionAccess(
  async (households: HouseholdDetails) => {
    Object.values(households).forEach(async (guests) => {
      const addedHouseholds = await createHousehold({});
      if (addedHouseholds.length === 0) return;
      guests.forEach(async (guest) => {
        await createGuest({
          firstName: guest.firstName,
          lastName: guest.lastName,
          householdId: addedHouseholds[0].id,
        });
      });
    });
  },
);
