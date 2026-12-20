import { Vendors, VendorTypes } from "../components/Vendor";
import { getVendorsPageData } from "../components/Vendor/VendorActions";
import { Heading } from "../globals.styles";
import * as Styled from "./Vendors.styles";

export default async function Page() {
  const pageData = await getVendorsPageData();

  return (
    <>
      <Heading>Vendors</Heading>
      <Styled.VendorsPageRow>
        <VendorTypes initialVendorTypes={pageData.types} />
      </Styled.VendorsPageRow>
      <Styled.VendorsPageRow>
        <Vendors types={pageData.types} vendors={pageData.vendors} />
      </Styled.VendorsPageRow>
    </>
  );
}
