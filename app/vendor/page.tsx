import { VendorForm } from "../components/Vendor";
import { BackLink } from "../globals.styles";
import * as Styled from "./Vendor.styles";

export default function Page() {
  return (
    <>
      <Styled.VendorPageRow>
        <BackLink href="/vendors">
          <img src="/left-arrow.svg" alt="Back to vendors" width={20} />
          Back to vendors
        </BackLink>
      </Styled.VendorPageRow>
      <VendorForm />
    </>
  );
}
