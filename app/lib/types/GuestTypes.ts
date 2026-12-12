export const EMPTY_GUEST: GuestDetails = {
  householdNumber: 0,
  firstName: "",
  lastName: "",
};

export interface GuestDetails {
  householdNumber: number;
  firstName: string;
  lastName: string;
}

export type HouseholdDetails = Record<number, GuestDetails[]>;
