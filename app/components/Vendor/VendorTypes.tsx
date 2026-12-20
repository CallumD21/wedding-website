"use client";

import { useState } from "react";
import { createType, updateType } from "./VendorActions";
import { IconButton, Message, Text } from "@/app/globals.styles";
import * as Styled from "./Vendor.styles";
import { VendorTypeDetails } from "@/app/lib/types/VendorTypes";

interface VendorTypesProps {
  initialVendorTypes: VendorTypeDetails[];
}

const VendorTypes = ({ initialVendorTypes }: VendorTypesProps) => {
  const [vendorTypes, setVendorTypes] =
    useState<VendorTypeDetails[]>(initialVendorTypes);
  const [updateIndex, setUpdateIndex] = useState<number | undefined>(undefined);
  const [updatedVendorName, setUpdatedVendorName] = useState<string>("");
  const [showError, setShowError] = useState<boolean>(false);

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
        ? [...vendorTypes, { ...addedVendorTypes[0], locked: false }]
        : vendorTypes.with(updateIndex, {
            ...addedVendorTypes[0],
            locked: vendorTypes[updateIndex].locked,
          });
      setVendorTypes(newVendorTypes);
    }
  };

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
    <Styled.VendorContainer>
      <Styled.VendorTitle>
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
      </Styled.VendorTitle>

      {vendorTypes.map((vendorType, index) => (
        <Styled.VendorTypesRow key={vendorType.id} $locked={vendorType.locked}>
          <div>
            {updateIndex === index ? (
              vendorTypeInputRow
            ) : (
              <>
                <Text>{vendorType.name}</Text>
                {updateIndex === undefined && (
                  <Styled.VendorTypeButtons>
                    {vendorType.locked && (
                      <img src="/lock.svg" alt="Booked" width={20} />
                    )}
                    <IconButton
                      onClick={() => {
                        setUpdateIndex(index);
                        setUpdatedVendorName(vendorType.name);
                      }}
                    >
                      <img src="/pencil.svg" alt="Edit type" width={20} />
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
    </Styled.VendorContainer>
  );
};

export default VendorTypes;
