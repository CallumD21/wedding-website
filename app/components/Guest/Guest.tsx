"use client";

import { Input, Text } from "@/app/globals.styles";

interface GuestProps {
  guestNumber: number;
}

const Guest = ({ guestNumber }: GuestProps) => {
  return (
    <>
      <Text>Guest {guestNumber}</Text>
      <Input placeholder="First name" type="text" />
      <Input placeholder="Last name" type="text" />
    </>
  );
};

export default Guest;
