import { BackLink, Heading } from "../globals.styles";

export default function Page() {
  return (
    <>
      <BackLink href="/vendors">
        <img src="/left-arrow.svg" alt="Back to vendors" width={20} />
        Back to vendors
      </BackLink>
      <Heading>Vendor</Heading>
    </>
  );
}
