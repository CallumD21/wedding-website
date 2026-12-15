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

  return (
    <Styled.VendorTypesTableContainer>
      <Styled.VendorTypesTableTitle>
        <h2>Vendor Types</h2>
        {!showAddVendorType && (
          <IconButton onClick={() => setShowAddVendorType(true)}>
            <img src="/green-plus.svg" alt="Add vendor type" width={20} />
          </IconButton>
        )}
      </Styled.VendorTypesTableTitle>
      <Table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {vendorTypes.map((vendorType) => (
            <tr key={vendorType.id}>
              <td>{vendorType.id}</td>
              <td>{vendorType.name}</td>
              <td></td>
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
                    <img src="/green-tick.svg" alt="Save" width={15} />
                  </IconButton>
                  <IconButton onClick={() => setShowAddVendorType(false)}>
                    <img src="/red-cross.svg" alt="Cancel" width={15} />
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
    </Styled.VendorTypesTableContainer>
  );
};

export default VendorTypesTable;
