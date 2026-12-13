"use client";

import { useEffect, useState } from "react";
import { createType, getTypes } from "./VendorActions";
import { VendorType } from "@/db/schema";
import { IconButton, Message, Table } from "@/app/globals.styles";
import * as Styled from "./Vendor.styles";

const VendorTypesTable = () => {
  const [vendorTypes, setVendorTypes] = useState<VendorType[]>([]);
  const [showAddVendorType, setShowAddVendorType] = useState<boolean>(false);
  const [newVendorName, setNewVendorName] = useState<string>("");
  const [showError, setShowError] = useState<boolean>(false);

  const loadVendorTypes = async () => {
    const loadedVendorTypes = await getTypes();
    setVendorTypes(loadedVendorTypes);
  };

  const submitVendorType = async () => {
    const vendorName = newVendorName.trim();
    if (
      vendorName.length === 0 ||
      vendorTypes.some((type) => type.name === vendorName)
    ) {
      setShowError(true);
    } else {
      setShowError(false);
      const addedVendorTypes = await createType(vendorName);
      setShowAddVendorType(false);
      setVendorTypes([...vendorTypes, ...addedVendorTypes]);
    }
  };

  useEffect(() => {
    loadVendorTypes();
  }, []);

  const addVendorTypeButton = !showAddVendorType && (
    <IconButton onClick={() => setShowAddVendorType(true)}>
      <img src="/green-plus.svg" alt="Green plus" width={20} />
    </IconButton>
  );

  return (
    <>
      Vendor Types:
      <Table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>{vendorTypes.length === 0 && addVendorTypeButton}</th>
          </tr>
        </thead>
        <tbody>
          {vendorTypes.map((vendorType, index) => (
            <tr key={vendorType.name}>
              <td>{vendorType.id}</td>
              <td>{vendorType.name}</td>
              <td>{vendorTypes.length === index + 1 && addVendorTypeButton}</td>
            </tr>
          ))}
          {showAddVendorType && (
            <tr>
              <td>{vendorTypes.length + 1}</td>
              <td>
                <Styled.VendorNameInput
                  id="Vendor name"
                  placeholder="Vendor name"
                  type="text"
                  value={newVendorName}
                  onChange={(e) => setNewVendorName(e.target.value)}
                />
              </td>
              <td>
                <Styled.AddTypeButtons>
                  <IconButton onClick={() => submitVendorType()}>
                    <img src="/green-tick.svg" alt="Green tick" width={15} />
                  </IconButton>
                  <IconButton onClick={() => setShowAddVendorType(false)}>
                    <img src="/red-cross.svg" alt="Red cross" width={15} />
                  </IconButton>
                </Styled.AddTypeButtons>
              </td>
            </tr>
          )}
        </tbody>
      </Table>
      {showError && (
        <Message $status="error">
          Vendor name must be unique and not empty
        </Message>
      )}
    </>
  );
};

export default VendorTypesTable;
