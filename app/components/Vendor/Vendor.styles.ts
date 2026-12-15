import { Input } from "@/app/globals.styles";
import styled from "styled-components";

export const VendorTypesTableContainer = styled.div`
  display: block;
  border: 2px solid #d1d5db;
  border-radius: 15px;
  padding: 20px;
  text-align: left;
`;

export const VendorTypesTableTitle = styled.div`
  display: flex;
  justify-content: space-between;

  h2 {
    margin: 0;
  }
`;

export const AddTypeButtons = styled.div`
  display: flex;
  gap: 5px;
`;

export const VendorNameInput = styled(Input)`
  margin: 0;
  padding: 0;
  border: none;
  outline: none;
`;
