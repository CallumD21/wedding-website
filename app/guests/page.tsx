import { GuestTable, HouseholdsGrid } from "../components/Guest";
import { Heading } from "../globals.styles";

export default function Guests() {
  return (
    <>
      <Heading>
        Guest page
      </Heading>
      <GuestTable />
      <HouseholdsGrid />
    </>
  );
}