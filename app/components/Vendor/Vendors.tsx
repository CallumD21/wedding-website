"use client";

import { IconLink } from "@/app/globals.styles";
import * as Styled from "./Vendor.styles";
import { VendorDetails } from "@/app/lib/types/VendorTypes";

interface VendorsProps {
  vendors: VendorDetails[];
}

const Vendors = ({ vendors }: VendorsProps) => (
  <Styled.VendorContainer>
    <Styled.VendorTitle>
      <h2>Vendors</h2>
      <IconLink href="/vendor">
        <img src="/green-plus.svg" alt="Add vendor" width={20} />
      </IconLink>
    </Styled.VendorTitle>
    <table>
      <thead>
        <tr>
          <th>Name</th>
          <th>Type</th>
          <th>Status</th>
          <th>Next payment</th>
        </tr>
      </thead>
      <tbody>
        {vendors.map((vendor) => (
          <tr key={vendor.id}>
            <td>{vendor.name}</td>
            <td>{vendor.type?.name}</td>
            <td>{vendor.status}</td>
            <td>-</td>
          </tr>
        ))}
      </tbody>
    </table>
  </Styled.VendorContainer>
);

export default Vendors;
