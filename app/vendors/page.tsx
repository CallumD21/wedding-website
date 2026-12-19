import { Vendors, VendorTypes } from "../components/Vendor";
import { Heading } from "../globals.styles";
import * as Styled from "./Vendor.styles";

export default function Page() {
  return (
    <>
      <Heading>Vendors</Heading>
      <Styled.VendorPageRow>
        <VendorTypes />
      </Styled.VendorPageRow>
      <Styled.VendorPageRow>
        <Vendors />
      </Styled.VendorPageRow>
    </>
  );
}
