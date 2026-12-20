import { VendorForm } from "../components/Vendor";
import { getVendorPageData } from "../components/Vendor/VendorActions";
import { BackLink } from "../globals.styles";
import * as Styled from "./Vendor.styles";

export default async function Page() {
  const pageData = await getVendorPageData();

  return (
    <>
      <Styled.VendorPageRow>
        <BackLink href="/vendors">
          <img src="/left-arrow.svg" alt="Back to vendors" width={20} />
          Back to vendors
        </BackLink>
      </Styled.VendorPageRow>
      <VendorForm vendorTypes={pageData.types} />
    </>
  );
}
