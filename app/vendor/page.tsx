import { Payments, VendorForm } from "../components/Vendor";
import { getVendorPageData } from "../components/Vendor/VendorActions";
import { BackLink } from "../globals.styles";
import { VendorStatus } from "../lib/types/VendorTypes";
import * as Styled from "./Vendor.styles";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const { id } = await searchParams;

  const pageData = await getVendorPageData(id);

  return (
    <>
      <Styled.VendorPageRow>
        <BackLink href="/vendors">
          <img src="/left-arrow.svg" alt="Back to vendors" width={20} />
          Back to vendors
        </BackLink>
      </Styled.VendorPageRow>
      <VendorForm
        key={pageData.vendor?.id ?? "new"}
        types={pageData.types}
        initialVendorDetails={pageData.vendor}
      />
      {pageData.vendor?.status === VendorStatus.BOOKED && (
        <Payments
          vendorId={pageData.vendor.id}
          initialPayments={pageData.payments}
        />
      )}
    </>
  );
}
