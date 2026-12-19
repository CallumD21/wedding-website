"use client";

import { IconLink } from "@/app/globals.styles";
import * as Styled from "./Vendor.styles";

const Vendors = () => (
  <Styled.VendorContainer>
    <Styled.VendorTitle>
      <h2>Vendors</h2>
      <IconLink href="/vendor">
        <img src="/green-plus.svg" alt="Add vendor type" width={20} />
      </IconLink>
    </Styled.VendorTitle>
  </Styled.VendorContainer>
);

export default Vendors;
