"use client";

import { useEffect, useState } from "react";
import { getAllGuests } from "./GuestActions";
import { GuestDetails } from "@/app/lib/types/GuestTypes";

const GuestTable = () => {
  const [guests, setGuests] = useState<GuestDetails[]>([]);

  const loadGuests = async () => {
    const loadedGuests = await getAllGuests();
    setGuests(loadedGuests);
  };

  useEffect(() => {
    loadGuests();
  }, []);
  return (
    <>
      GuestTable:
      <table>
        <thead>
          <tr>
            <th>First name</th>
            <th>Last name</th>
          </tr>
        </thead>
        <tbody>
          {guests.map((guest) => (
            <tr>
              <td>{guest.firstName}</td>
              <td>{guest.lastName}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
};

export default GuestTable;
