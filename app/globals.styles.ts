import styled, { createGlobalStyle, css } from "styled-components";

export const GlobalStyles = createGlobalStyle`
  html,
  body {
    padding: 0;
    margin: 0;
      font-family: Arial, Helvetica, sans-serif;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  * {
    box-sizing: border-box;
  }
`;

export const Heading = styled.h1`
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 3rem;
`;

const buttonStyles = css`
  padding: 0.6rem 1.25rem;
  margin-bottom: 1rem;
  border-radius: 8px;
  font-family: inherit;
  font-size: 16px;
  cursor: pointer;
  transition:
    background 0.15s,
    border-color 0.15s;

  &:focus-visible {
    outline: 2px solid #185fa5;
    outline-offset: 2px;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

export const Button = styled.button<{ $primary?: boolean }>`
  ${buttonStyles}
  border: 2px solid ${(props) => (props.$primary ? "#185fa5" : "#d1d5db")};
  background: ${(props) => (props.$primary ? "#185fa5" : "white")};
  color: ${(props) => (props.$primary ? "white" : "#333333")};

  &:hover:not(:disabled) {
    background: ${(props) => (props.$primary ? "#144d85" : "#f3f4f6")};
    border-color: ${(props) => (props.$primary ? "#144d85" : "#9ca3af")};
  }
`;

export const GuestButton = styled.button<{ $primary?: boolean }>`
  ${buttonStyles}
  border: 2px solid palevioletred;
  background: ${(props) => (props.$primary ? "palevioletred" : "white")};
  color: ${(props) => (props.$primary ? "white" : "palevioletred")};

  &:focus-visible {
    outline-color: palevioletred;
  }

  &:hover:not(:disabled) {
    background: ${(props) => (props.$primary ? "#c8567f" : "#fdf0f4")};
  }
`;

export const IconButton = styled.button`
  display: flex;
  border: 0;
  background: transparent;
  cursor: pointer;
`;

export const IconLink = styled.a`
  display: flex;
`;

export const BackLink = styled.a`
  display: flex;
  color: #185fa5;
`;

const fieldStyles = css<{ $error?: boolean }>`
  display: block;
  width: 100%;
  padding: 0.6rem 0.75rem;
  margin-bottom: ${(props) => (props.$error ? "0.25rem" : "1rem")};
  border: 2px solid ${(props) => (props.$error ? "red" : "#d1d5db")};
  border-radius: 8px;
  background: white;
  font-family: inherit;
  font-size: 16px;

  &:focus {
    outline: none;
    border-color: ${(props) => (props.$error ? "red" : "#185fa5")};
  }

  &::placeholder {
    color: #6b7280;
  }
`;

export const Input = styled.input<{ $error?: boolean }>`
  ${fieldStyles}
`;

export const Dropdown = styled.select<{ $error?: boolean }>`
  ${fieldStyles}
  cursor: pointer;

  &:has(option[hidden]:checked) {
    color: #6b7280;
  }
`;

export const DropdownOption = styled.option`
  padding: 0.5rem 0.75rem;
  background: white;
  color: black;
  font-size: 16px;
`;

export const TextButton = styled.button`
  background: unset;
  border: unset;
  text-decoration: underline;
  cursor: pointer;

  &:hover {
    text-decoration: none;
  }
`;

export const Message = styled.text<{ $status?: string; $spacing?: boolean }>`
  display: block;
  color: ${(props) => (props.$status === "error" ? "red" : "green")};
  font-size: 14px;
  margin-bottom: ${(props) => (props.$spacing === false ? "0" : "1rem")};
`;

export const Text = styled.p<{ $secondary?: boolean }>`
  text-align: ${(props) => (props.$secondary ? "center" : "left")};
  font-size: ${(props) => (props.$secondary ? "14px" : "18px")};
  color: ${(props) => (props.$secondary ? "#6b7280" : "inherit")};
  margin: ${(props) => (props.$secondary ? "0.75rem 0 0" : undefined)};
`;

export const DataTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 16px;
  text-align: left;

  th,
  td {
    padding: 0.6rem 0.75rem;
    border-bottom: 1px solid #e5e7eb;
    vertical-align: middle;
  }

  th {
    border-bottom: 2px solid #d1d5db;
    color: #6b7280;
    font-size: 14px;
    font-weight: 600;
    white-space: nowrap;
  }

  tbody tr:last-child td {
    border-bottom: none;
  }
`;

export const DataRow = styled.tr<{
  $locked?: boolean;
  $overdue?: boolean;
  $clickable?: boolean;
}>`
  background: ${(props) =>
    props.$locked ? "#e8f5e9" : props.$overdue ? "#fdecea" : "transparent"};
  cursor: ${(props) => (props.$clickable ? "pointer" : "default")};

  &:hover {
    background: ${(props) =>
      props.$locked
        ? "#d7eedb"
        : props.$overdue
          ? "#f9d7d3"
          : props.$clickable
            ? "#f3f4f6"
            : "transparent"};
  }

  input {
    margin-bottom: 0;
  }
`;

export const IconCell = styled.td`
  width: 1%;
  white-space: nowrap;

  & > div {
    display: flex;
    justify-content: flex-end;
    gap: 5px;
  }
`;
