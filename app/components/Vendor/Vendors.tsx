"use client";

import { IconLink } from "@/app/globals.styles";
import * as Styled from "./Vendor.styles";
import { VendorDetails } from "@/app/lib/types/VendorTypes";
import { VendorType } from "@/db/schema";

interface VendorsProps {
  vendors: VendorDetails[];
  types: VendorType[];
}

const Vendors = ({ vendors, types }: VendorsProps) => (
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
          <th></th>
        </tr>
      </thead>
      <tbody>
        {vendors.map((vendor) => (
          <tr key={vendor.id}>
            <td>{vendor.name}</td>
            <td>{types.find((type) => type.id === vendor.typeId)?.name}</td>
            <td>{vendor.status}</td>
            <td>-</td>
            <td>
              <IconLink href={`/vendor?id=${vendor.id}`}>
                <img src="/pencil.svg" alt="Edit vendor" width={20} />
              </IconLink>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </Styled.VendorContainer>
);

export default Vendors;
