"use server";

import { createGuest, createHousehold } from "@/app/lib/actions";
import { HouseholdDetails } from "@/app/lib/types/GuestTypes";

export async function addHouseholds(households: HouseholdDetails) {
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
}
