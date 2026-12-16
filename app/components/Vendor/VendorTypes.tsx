"use client";

import { useEffect, useState } from "react";
import { createType, getTypes, updateType } from "./VendorActions";
import { VendorType } from "@/db/schema";
import { IconButton, Message, Text } from "@/app/globals.styles";
import * as Styled from "./Vendor.styles";

const VendorTypes = () => {
  const [vendorTypes, setVendorTypes] = useState<VendorType[]>([]);
  const [updateIndex, setUpdateIndex] = useState<number | undefined>(undefined);
  const [updatedVendorName, setUpdatedVendorName] = useState<string>("");
  const [showError, setShowError] = useState<boolean>(false);

  const loadVendorTypes = async () => {
    const loadedVendorTypes = await getTypes();
    setVendorTypes(loadedVendorTypes);
  };

  const cancelVendorType = () => {
    setUpdateIndex(undefined);
    setShowError(false);
  };

  const updateVendorType = async () => {
    if (updateIndex === undefined) return;

    const isAdd = vendorTypes.length === updateIndex;
    const vendorName = updatedVendorName.trim();

    if (!isAdd && vendorTypes[updateIndex].name === vendorName)
      return cancelVendorType();
    else if (
      vendorName.length === 0 ||
      vendorTypes.some(
        (type, index) =>
          index !== updateIndex &&
          type.name.toLowerCase() === vendorName.toLowerCase(),
      )
    ) {
      setShowError(true);
    } else {
      setShowError(false);
      const addedVendorTypes = isAdd
        ? await createType(vendorName)
        : await updateType(vendorTypes[updateIndex].id, vendorName);
      setUpdateIndex(undefined);
      setUpdatedVendorName("");
      const newVendorTypes = isAdd
        ? [...vendorTypes, ...addedVendorTypes]
        : vendorTypes.with(updateIndex, addedVendorTypes[0]);
      setVendorTypes(newVendorTypes);
    }
  };

  useEffect(() => {
    loadVendorTypes();
  }, []);

  const vendorTypeInputRow = (
    <>
      <Styled.VendorNameInput
        id="Vendor name"
        placeholder="Input vendor name"
        type="text"
        value={updatedVendorName}
        onChange={(e) => setUpdatedVendorName(e.target.value)}
      />
      <Styled.VendorTypeButtons>
        <IconButton onClick={() => updateVendorType()}>
          <img src="/green-tick.svg" alt="Save" width={20} />
        </IconButton>
        <IconButton onClick={() => cancelVendorType()}>
          <img src="/red-cross.svg" alt="Cancel" width={20} />
        </IconButton>
      </Styled.VendorTypeButtons>
    </>
  );

  const errorMessage = (
    <Message $status="error">Vendor name must be unique and not empty</Message>
  );

  return (
    <Styled.VendorTypesContainer>
      <Styled.VendorTypesTitle>
        <h2>Vendor Types</h2>
        {updateIndex === undefined && (
          <IconButton
            onClick={() => {
              setUpdateIndex(vendorTypes.length);
              setUpdatedVendorName("");
            }}
          >
            <img src="/green-plus.svg" alt="Add vendor type" width={20} />
          </IconButton>
        )}
      </Styled.VendorTypesTitle>

      {vendorTypes.map((vendorType, index) => (
        <Styled.VendorTypesRow key={vendorType.id}>
          <div>
            {updateIndex === index ? (
              vendorTypeInputRow
            ) : (
              <>
                <Text>{vendorType.name}</Text>
                {updateIndex === undefined && (
                  <Styled.VendorTypeButtons>
                    <IconButton
                      onClick={() => {
                        setUpdateIndex(index);
                        setUpdatedVendorName(vendorType.name);
                      }}
                    >
                      <img src="/pencil.svg" alt="Edit" width={20} />
                    </IconButton>
                  </Styled.VendorTypeButtons>
                )}
              </>
            )}
          </div>
          {showError && updateIndex === index && errorMessage}
        </Styled.VendorTypesRow>
      ))}

      {updateIndex === vendorTypes.length && (
        <Styled.VendorTypesRow>
          <div>{vendorTypeInputRow}</div>
          {showError && errorMessage}
        </Styled.VendorTypesRow>
      )}
    </Styled.VendorTypesContainer>
  );
};

export default VendorTypes;
