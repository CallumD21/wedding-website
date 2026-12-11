"use client";

import { useState } from "react";
import { Button } from "@/app/globals.styles";
import Household from "./Household";

const HouseholdsGrid = () => {
  const [households, setHouseholds] = useState<number>(0);

  return (
    <>
      <Button type="button" onClick={() => setHouseholds(households + 1)}>
        Add Household
      </Button>

      {Array(households)
        .fill(1)
        .map((_, index) => (
          <Household householdNumber={index + 1} />
        ))}
    </>
  );
};

export default HouseholdsGrid;
