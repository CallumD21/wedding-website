"use client";

import { useState } from "react";
import * as Styled from "./Household.styles";
import Guest from "./Guest";

interface HouseholdProps {
  householdNumber: number;
}

const Household = ({ householdNumber }: HouseholdProps) => {
  const [numberOfGuests, setNumberOfGuests] = useState<number>(1);

  return (
    <Styled.HouseholdContainer>
      Household {householdNumber}
      <Styled.AddGuestButton
        type="button"
        onClick={() => setNumberOfGuests(numberOfGuests + 1)}
      >
        Add Guest
      </Styled.AddGuestButton>
      {Array(numberOfGuests)
        .fill(1)
        .map((_, index) => (
          <Guest guestNumber={index + 1} />
        ))}
    </Styled.HouseholdContainer>
  );
};

export default Household;
