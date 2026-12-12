"use client";

import { useState } from "react";
import { Button } from "@/app/globals.styles";
import Household from "./Household";
import { EMPTY_GUEST, HouseholdDetails } from "@/app/lib/types/GuestTypes";
import { addHouseholds } from "./GuestActions";

const HouseholdsGrid = () => {
  const [households, setHouseholds] = useState<HouseholdDetails>({});

  const saveHouseholds = (newHouseholds: HouseholdDetails) => {
    addHouseholds(newHouseholds);
  };

  return (
    <>
      <Button
        type="button"
        onClick={() =>
          setHouseholds((prevHouseholds) => ({
            ...prevHouseholds,
            [Object.keys(prevHouseholds).length]: [
              {
                ...EMPTY_GUEST,
                householdNumber: Object.keys(prevHouseholds).length + 1,
              },
            ],
          }))
        }
      >
        Add Household
      </Button>

      <Button $primary type="button" onClick={() => saveHouseholds(households)}>
        Save
      </Button>

      {Object.keys(households).map((_, index) => (
        <Household
          householdNumber={index + 1}
          updateHouseholdGuests={(newHouseholdGuests) =>
            setHouseholds((prevHouseholds) => ({
              ...prevHouseholds,
              [index]: newHouseholdGuests,
            }))
          }
        />
      ))}
    </>
  );
};

export default HouseholdsGrid;
