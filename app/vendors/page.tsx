import { VendorTypes } from "../components/Vendor";
import { Heading } from "../globals.styles";
import * as Styled from "./Vendor.styles";

export default function Vendors() {
  return (
    <>
      <Heading>Vendors</Heading>
      <Styled.VendorPageRow>
        <VendorTypes />
      </Styled.VendorPageRow>
    </>
  );
}
