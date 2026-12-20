"use client";

import { useEffect, useState, SubmitEvent, ReactNode } from "react";
import {
  Button,
  Dropdown,
  DropdownOption,
  Input,
  Message,
} from "@/app/globals.styles";
import * as Styled from "./Vendor.styles";
import { submitVendor, getTypes } from "./VendorActions";
import { vendorStatusEnum, VendorType } from "@/db/schema";
import { VendorErrors } from "@/app/lib/types/VendorTypes";
import { useRouter } from "next/router";

const Field = ({
  errors,
  children,
  wide,
}: {
  errors?: string[];
  children: ReactNode;
  wide?: boolean;
}) => (
  <div style={wide ? { gridColumn: "1 / -1" } : undefined}>
    {children}
    {errors?.map((error) => (
      <Message key={error} $status="error" $spacing={false}>
        {error}
      </Message>
    ))}
  </div>
);

const VendorForm = () => {
  const router = useRouter();
  
  const [vendorTypes, setVendorTypes] = useState<VendorType[]>([]);
  const [createVendorErrors, setCreateVendorErrors] = useState<VendorErrors>();

  const loadVendorTypes = async () => {
    const loadedVendorTypes = await getTypes();
    setVendorTypes(loadedVendorTypes);
  };

  const onCreateVendor = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    setCreateVendorErrors(undefined);
    const formState = await submitVendor(new FormData(event.currentTarget));

    if (formState.success) {
      router.push("/vendors");
    } else {
      setCreateVendorErrors(formState.errors);
    }
  };

  useEffect(() => {
    loadVendorTypes();
  }, []);

  return (
    <Styled.VendorContainer>
      <h2>Vendor details</h2>
      <form onSubmit={onCreateVendor} noValidate>
        <Styled.VendorForm>
          <Field errors={createVendorErrors?.name}>
            <Input
              id="name"
              name="name"
              placeholder="Name"
              type="text"
              $error={!!createVendorErrors?.name}
            />
          </Field>

          <Field errors={createVendorErrors?.typeId}>
            <Dropdown
              id="typeId"
              name="typeId"
              defaultValue=""
              $error={!!createVendorErrors?.typeId}
            >
              <DropdownOption value="" disabled hidden>
                Type
              </DropdownOption>
              {vendorTypes.map((type) => (
                <DropdownOption key={type.id} value={type.id}>
                  {type.name}
                </DropdownOption>
              ))}
            </Dropdown>
          </Field>

          <Field errors={createVendorErrors?.status}>
            <Dropdown
              id="status"
              name="status"
              defaultValue=""
              $error={!!createVendorErrors?.status}
            >
              <DropdownOption value="" disabled hidden>
                Status
              </DropdownOption>
              {vendorStatusEnum.enumValues.map((status) => (
                <DropdownOption key={status} value={status}>
                  {status}
                </DropdownOption>
              ))}
            </Dropdown>
          </Field>

          <Field errors={createVendorErrors?.totalCost}>
            <Input
              id="totalCost"
              name="totalCost"
              placeholder="Total cost"
              type="number"
              step="0.01"
              $error={!!createVendorErrors?.totalCost}
            />
          </Field>

          <Field errors={createVendorErrors?.contactName}>
            <Input
              id="contactName"
              name="contactName"
              placeholder="Contact name"
              type="text"
              $error={!!createVendorErrors?.contactName}
            />
          </Field>

          <Field errors={createVendorErrors?.email}>
            <Input
              id="email"
              name="email"
              placeholder="Email"
              type="email"
              $error={!!createVendorErrors?.email}
            />
          </Field>

          <Field errors={createVendorErrors?.phoneNumber}>
            <Input
              id="phoneNumber"
              name="phoneNumber"
              placeholder="Phone"
              type="tel"
              $error={!!createVendorErrors?.phoneNumber}
            />
          </Field>

          <Field errors={createVendorErrors?.website}>
            <Input
              id="website"
              name="website"
              placeholder="Website"
              type="url"
              $error={!!createVendorErrors?.website}
            />
          </Field>

          <Field wide errors={createVendorErrors?.notes}>
            <Input
              id="notes"
              name="notes"
              placeholder="Notes"
              type="text"
              $error={!!createVendorErrors?.notes}
            />
          </Field>
        </Styled.VendorForm>

        <Styled.VendorFormButtons>
          <Button $primary type="submit">
            Save
          </Button>
        </Styled.VendorFormButtons>
      </form>
    </Styled.VendorContainer>
  );
};

export default VendorForm;
