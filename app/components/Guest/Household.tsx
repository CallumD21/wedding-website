"use client";

import { useState } from "react";
import * as Styled from "./Guest.styles";
import Guest from "./Guest";
import { EMPTY_GUEST, GuestDetails } from "@/app/lib/types/GuestTypes";

interface HouseholdProps {
  householdNumber: number;
  updateHouseholdGuests: (guests: GuestDetails[]) => void;
}

const Household = ({
  householdNumber,
  updateHouseholdGuests,
}: HouseholdProps) => {
  const EMPTY_HOUSEHOLD_GUEST: GuestDetails = {
    ...EMPTY_GUEST,
    householdNumber,
  };

  const [guests, setGuests] = useState<GuestDetails[]>([EMPTY_HOUSEHOLD_GUEST]);

  const updateGuests = (newGuests: GuestDetails[]) => {
    setGuests(newGuests);
    updateHouseholdGuests(newGuests);
  };

  return (
    <Styled.HouseholdContainer>
      Household {householdNumber}
      <Styled.AddGuestButton
        type="button"
        onClick={() => updateGuests([...guests, EMPTY_HOUSEHOLD_GUEST])}
      >
        Add Guest
      </Styled.AddGuestButton>
      {guests.map((currentGuest, currentIndex) => (
        <Guest
          guestNumber={currentIndex + 1}
          guest={currentGuest}
          updateGuest={(newGuest) =>
            updateGuests(
              guests.map((guest, guestIndex) =>
                guestIndex === currentIndex ? newGuest : guest,
              ),
            )
          }
        />
      ))}
    </Styled.HouseholdContainer>
  );
};

export default Household;
