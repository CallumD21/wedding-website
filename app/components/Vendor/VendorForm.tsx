"use client";

import { useState, SubmitEvent, ReactNode } from "react";
import {
  Button,
  Dropdown,
  DropdownOption,
  Input,
  Message,
} from "@/app/globals.styles";
import * as Styled from "./Vendor.styles";
import { submitVendor } from "./VendorActions";
import { vendorStatusEnum, VendorType } from "@/db/schema";
import {
  VendorDetails,
  VendorErrors,
  VendorStatus,
} from "@/app/lib/types/VendorTypes";
import { useRouter } from "next/navigation";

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

interface VendorFormProps {
  types: VendorType[];
  initialVendorDetails?: VendorDetails;
}

const VendorForm = ({ types, initialVendorDetails }: VendorFormProps) => {
  const router = useRouter();
  const [vendorDetails, setVendorDetails] = useState<Partial<VendorDetails>>(
    initialVendorDetails ?? {},
  );
  const [createVendorErrors, setCreateVendorErrors] = useState<VendorErrors>();

  const onSubmitVendor = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    setCreateVendorErrors(undefined);
    const formState = await submitVendor(
      vendorDetails,
      initialVendorDetails?.id,
    );

    if (formState.success) {
      router.push("/vendors");
    } else {
      setCreateVendorErrors(formState.errors);
    }
  };

  return (
    <Styled.VendorContainer>
      <h2>Vendor details</h2>
      <form onSubmit={onSubmitVendor} noValidate>
        <Styled.VendorForm>
          <Field errors={createVendorErrors?.name}>
            <Input
              id="name"
              name="name"
              placeholder="Name"
              type="text"
              value={vendorDetails?.name ?? ""}
              onChange={(e) =>
                setVendorDetails({ ...vendorDetails, name: e.target.value })
              }
              $error={!!createVendorErrors?.name}
            />
          </Field>

          <Field errors={createVendorErrors?.typeId}>
            <Dropdown
              id="typeId"
              name="typeId"
              value={vendorDetails.typeId ?? ""}
              onChange={(e) =>
                setVendorDetails({
                  ...vendorDetails,
                  typeId: Number(e.target.value),
                })
              }
              $error={!!createVendorErrors?.typeId}
            >
              <DropdownOption value="" disabled hidden>
                Type
              </DropdownOption>
              {types.map((type) => (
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
              value={vendorDetails.status ?? ""}
              onChange={(e) =>
                setVendorDetails({
                  ...vendorDetails,
                  status: e.target.value as VendorStatus,
                })
              }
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
              value={vendorDetails?.totalCost ?? ""}
              onChange={(e) =>
                setVendorDetails({
                  ...vendorDetails,
                  totalCost: Number(e.target.value),
                })
              }
              $error={!!createVendorErrors?.totalCost}
            />
          </Field>

          <Field errors={createVendorErrors?.contactName}>
            <Input
              id="contactName"
              name="contactName"
              placeholder="Contact name"
              type="text"
              value={vendorDetails?.contactName ?? ""}
              onChange={(e) =>
                setVendorDetails({
                  ...vendorDetails,
                  contactName: e.target.value,
                })
              }
              $error={!!createVendorErrors?.contactName}
            />
          </Field>

          <Field errors={createVendorErrors?.email}>
            <Input
              id="email"
              name="email"
              placeholder="Email"
              type="email"
              value={vendorDetails?.email ?? ""}
              onChange={(e) =>
                setVendorDetails({ ...vendorDetails, email: e.target.value })
              }
              $error={!!createVendorErrors?.email}
            />
          </Field>

          <Field errors={createVendorErrors?.phoneNumber}>
            <Input
              id="phoneNumber"
              name="phoneNumber"
              placeholder="Phone"
              type="tel"
              value={vendorDetails?.phoneNumber ?? ""}
              onChange={(e) =>
                setVendorDetails({
                  ...vendorDetails,
                  phoneNumber: e.target.value,
                })
              }
              $error={!!createVendorErrors?.phoneNumber}
            />
          </Field>

          <Field errors={createVendorErrors?.website}>
            <Input
              id="website"
              name="website"
              placeholder="Website"
              type="url"
              value={vendorDetails?.website ?? ""}
              onChange={(e) =>
                setVendorDetails({ ...vendorDetails, website: e.target.value })
              }
              $error={!!createVendorErrors?.website}
            />
          </Field>

          <Field wide errors={createVendorErrors?.notes}>
            <Input
              id="notes"
              name="notes"
              placeholder="Notes"
              type="text"
              value={vendorDetails?.notes ?? ""}
              onChange={(e) =>
                setVendorDetails({ ...vendorDetails, notes: e.target.value })
              }
              $error={!!createVendorErrors?.notes}
            />
          </Field>
        </Styled.VendorForm>

        <Styled.VendorFormButtons>
          <Button $primary type="submit">
            {initialVendorDetails ? "Update" : "Save"}
          </Button>
        </Styled.VendorFormButtons>
      </form>
    </Styled.VendorContainer>
  );
};

export default VendorForm;
