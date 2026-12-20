import { Input } from "@/app/globals.styles";
import styled from "styled-components";

export const VendorContainer = styled.div`
  display: block;
  min-width: 335px;
  border: 2px solid #d1d5db;
  border-radius: 15px;
  padding: 20px;
  text-align: left;

  h2 {
    margin: 0;
  }
`;

export const VendorTitle = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const VendorTypesRow = styled.div`
  border-bottom: 1px solid #d1d5db;

  & > div {
    display: flex;
    justify-content: space-between;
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
