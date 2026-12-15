"use client";

import { useEffect, useState } from "react";
import { createType, getTypes } from "./VendorActions";
import { VendorType } from "@/db/schema";
import { IconButton, Message, Table, Text } from "@/app/globals.styles";
import * as Styled from "./Vendor.styles";

const VendorTypes = () => {
  const [vendorTypes, setVendorTypes] = useState<VendorType[]>([]);
  const [showAddVendorType, setShowAddVendorType] = useState<boolean>(false);
  const [newVendorName, setNewVendorName] = useState<string>("");
  const [showError, setShowError] = useState<boolean>(false);

  const loadVendorTypes = async () => {
    const loadedVendorTypes = await getTypes();
    setVendorTypes(loadedVendorTypes);
  };

  const cancelVendorType = () => {
    setShowError(false);
    setShowAddVendorType(false);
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
    <Styled.VendorTypesContainer>
      <Styled.VendorTypesTitle>
        <h2>Vendor Types</h2>
        {!showAddVendorType && (
          <IconButton onClick={() => setShowAddVendorType(true)}>
            <img src="/green-plus.svg" alt="Add vendor type" width={20} />
          </IconButton>
        )}
      </Styled.VendorTypesTitle>

      {vendorTypes.map((vendorType) => (
        <Styled.VendorTypesRow key={vendorType.id}>
          <div>
            <Text>{vendorType.name}</Text>
          </div>
        </Styled.VendorTypesRow>
      ))}

      {showAddVendorType && (
        <Styled.VendorTypesRow>
          <div>
            <Styled.VendorNameInput
              id="Vendor name"
              placeholder="Input vendor name"
              type="text"
              value={newVendorName}
              onChange={(e) => setNewVendorName(e.target.value)}
            />
            <Styled.AddTypeButtons>
              <IconButton onClick={() => submitVendorType()}>
                <img src="/green-tick.svg" alt="Save" width={20} />
              </IconButton>
              <IconButton onClick={() => cancelVendorType()}>
                <img src="/red-cross.svg" alt="Cancel" width={20} />
              </IconButton>
            </Styled.AddTypeButtons>
          </div>
          {showError && (
            <Message $status="error">
              Vendor name must be unique and not empty
            </Message>
          )}
        </Styled.VendorTypesRow>
      )}
    </Styled.VendorTypesContainer>
  );
};

export default VendorTypes;
