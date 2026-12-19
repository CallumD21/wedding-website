"use client";

import { Dropdown, DropdownOption, Input } from "@/app/globals.styles";
import * as Styled from "./Vendor.styles";
import { useEffect, useState } from "react";
import { getTypes } from "./VendorActions";
import { vendorStatusEnum, VendorType } from "@/db/schema";

const VendorForm = () => {
  const [vendorTypes, setVendorTypes] = useState<VendorType[]>([]);

  const loadVendorTypes = async () => {
    const loadedVendorTypes = await getTypes();
    setVendorTypes(loadedVendorTypes);
  };

  useEffect(() => {
    loadVendorTypes();
  }, []);

  return (
    <Styled.VendorContainer>
      <h2>Vendor details</h2>
      <Styled.VendorGrid>
        <Input id="Name" placeholder="Name" type="text" />
        <Dropdown id="Type" name="Type">
          <DropdownOption hidden>Type</DropdownOption>
          {vendorTypes.map((type) => (
            <DropdownOption value={type.id}>{type.name}</DropdownOption>
          ))}
        </Dropdown>
        <Dropdown id="Status" name="Status">
          <DropdownOption hidden>Status</DropdownOption>
          {vendorStatusEnum.enumValues.map((status) => (
            <DropdownOption value={status}>{status}</DropdownOption>
          ))}
        </Dropdown>
        <Input id="Cost" placeholder="Total cost" type="number" />
        <Input id="Contact" placeholder="Contact name" type="text" />
        <Input id="Email" placeholder="Email" type="email" />
        <Input id="Phone" placeholder="Phone" type="tel" />
        <Input id="Website" placeholder="Website" type="url" />
        <Input id="Notes" placeholder="Notes" type="text" />
      </Styled.VendorGrid>
    </Styled.VendorContainer>
  );
};

export default VendorForm;
