"use client";

import {
  DataRow,
  DataTable,
  IconCell,
  IconLink,
  Text,
} from "@/app/globals.styles";
import * as Styled from "./Vendor.styles";
import { VendorDetails, VendorStatus } from "@/app/lib/types/VendorTypes";
import { VendorType } from "@/db/schema";
import { useRouter } from "next/navigation";

interface VendorsProps {
  vendors: VendorDetails[];
  types: VendorType[];
}

const Vendors = ({ vendors, types }: VendorsProps) => {
  const router = useRouter();
  return (
    <Styled.VendorContainer>
      <Styled.VendorTitle>
        <h2>Vendors</h2>
        <IconLink href="/vendor">
          <img src="/green-plus.svg" alt="Add vendor" width={20} />
        </IconLink>
      </Styled.VendorTitle>
      <DataTable>
        <thead>
          <tr>
            <th></th>
            <th>Name</th>
            <th>Type</th>
            <th>Status</th>
            <th>Next payment</th>
            <th>Total cost</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {vendors.map((vendor) => {
            const locked = vendor.status === VendorStatus.BOOKED;
            return (
              <DataRow
                key={vendor.id}
                $locked={locked}
                $clickable
                onClick={() => router.push(`/vendor?id=${vendor.id}`)}
              >
                <IconCell>
                  {locked && <img src="/lock.svg" alt="Booked" width={20} />}
                </IconCell>
                <td>{vendor.name}</td>
                <td>{types.find((type) => type.id === vendor.typeId)?.name}</td>
                <td>{vendor.status}</td>
                <td>-</td>
                <td>
                  {vendor.totalCost?.toLocaleString("en-GB", {
                    style: "currency",
                    currency: "GBP",
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 2,
                  })}
                </td>
                <IconCell>
                  <div>
                    {!locked && (
                      <img src="/trash.svg" alt="Delete vendor" width={20} />
                    )}
                  </div>
                </IconCell>
              </DataRow>
            );
          })}
        </tbody>
      </DataTable>
      <Text $secondary>
        Click a row to open that vendor. Green plus adds a new one. Booked
        vendors cannot be deleted.
      </Text>
    </Styled.VendorContainer>
  );
};
export default Vendors;
