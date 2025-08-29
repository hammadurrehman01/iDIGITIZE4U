"use client";

import Header from "./headers/Header";
import Footer from "./footer/Footer";
import Topbar from "./headers/topbar/Topbar";
import { useEffect, useState } from "react";
import Loader from "../core/Loader";

function Layout({ children }) {
  return (
    <div>
      <Topbar />
      <Header />
      <main> {children}</main>
      <Footer />
    </div>
  );
}

export default Layout;
