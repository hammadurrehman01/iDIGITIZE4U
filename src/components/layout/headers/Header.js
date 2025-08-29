import React from "react";
import GuestHeader from "./guestHeader/GuestHeader";
import ReduxProvider from "@/providers/ReduxProviders";

function Header() {
  return (
    <header className="sticky top-0 bg-white shadow-lg z-[99999999999999]">
      <GuestHeader />
    </header>
  );
}

export default Header;
