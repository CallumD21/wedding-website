import { Input } from "@/app/globals.styles";
import styled from "styled-components";

export const VendorContainer = styled.div`
  display: block;
  min-width: 335px;
  border: 2px solid #d1d5db;
  border-radius: 15px;
  padding: 20px;
  text-align: left;
  margin-bottom: 30px;

  h2 {
    margin: 0;
  }
`;

export const VendorTitle = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

export const VendorTypesRow = styled.div<{
  $locked?: boolean;
}>`
  padding: 0 0.75rem;
  background: ${(props) => (props.$locked ? "#e8f5e9" : "transparent")};
  border-bottom: 1px solid #e5e7eb;

  &:last-child {
    border-bottom: none;
  }

  & > div {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 0.6rem 0;
  }

  p {
    margin: 0;
    font-size: 16px;
  }

  input {
    margin: 0;
    font-size: 16px;
  }
`;

export const VendorTypeButtons = styled.div`
  display: flex;
  gap: 5px;
`;

export const VendorNameInput = styled(Input)`
  margin: 1rem 0;
  padding: 0;
  border: none;
  outline: none;
  font-size: 18px;
`;

export const VendorForm = styled.div`
  display: grid;
  grid-template-columns: auto auto;
  gap: 20px;
  padding: 20px 0;
`;

export const VendorFormButtons = styled.div`
  display: flex;
  justify-content: end;

  button {
    margin: 0;
  }
`;
