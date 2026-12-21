"use client";

import { LogOutButton } from "./Navbar.styles";
import { logOut } from "../Login/LoginActions";

const NavbarLogOutButton = () => (
  <LogOutButton onClick={() => logOut()}>Log out</LogOutButton>
);

export default NavbarLogOutButton;
