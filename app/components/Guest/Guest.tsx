"use client";

import { Input, Text } from "@/app/globals.styles";
import { GuestDetails } from "@/app/lib/types/GuestTypes";

interface GuestProps {
  guestNumber: number;
  guest: GuestDetails;
  updateGuest: (guest: GuestDetails) => void;
}

const Guest = ({ guestNumber, guest, updateGuest }: GuestProps) => {
  return (
    <>
      <Text>Guest {guestNumber}</Text>
      <Input
        placeholder="First name"
        type="text"
        onChange={(e) =>
          updateGuest({
            ...guest,
            firstName: e.target.value,
          })
        }
      />
      <Input
        placeholder="Last name"
        type="text"
        onChange={(e) =>
          updateGuest({
            ...guest,
            lastName: e.target.value,
          })
        }
      />
    </>
  );
};

export default Guest;
