import { Button } from "@/app/globals.styles";
import styled from "styled-components";

export const HouseholdContainer = styled.form`
  border: 2px solid black;
  position: relative;
  max-width: 500px;
  padding: 10px;
  margin: 20px auto;
`;

export const AddGuestButton = styled(Button)`
  position: absolute;
  top: 10px;
  right: 10px;
`;
