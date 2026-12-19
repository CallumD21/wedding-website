import { Vendors, VendorTypes } from "../components/Vendor";
import { Heading } from "../globals.styles";
import * as Styled from "./Vendors.styles";

export default function Page() {
  return (
    <>
      <Heading>Vendors</Heading>
      <Styled.VendorsPageRow>
        <VendorTypes />
      </Styled.VendorsPageRow>
      <Styled.VendorsPageRow>
        <Vendors />
      </Styled.VendorsPageRow>
    </>
  );
}
