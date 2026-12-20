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

export const Message = styled.text<{ $status?: string, $spacing?: boolean }>`
  display: block;
  color: ${(props) => (props.$status === "error" ? "red" : "green")};
  font-size: 14px;
  margin-bottom: ${(props) => (props.$spacing === false ? "0" : "1rem")};;
`;

export const Text = styled.p`
  text-align: left;
  font-size: 18px;
`;

export const Table = styled.table`
  min-width: 300px;
  border-collapse: collapse;
  margin: 20px auto;

  th,
  td {
    border: 1px solid black;
    border-collapse: collapse;
    padding: 5px;
  }
`;
