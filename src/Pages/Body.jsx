import React from "react";
import Navbar from "../Components/NavBar";
import { Outlet } from "react-router-dom";

const Body = () => {
  return (
    <>
      <Navbar />
      <Outlet />
    </>
  );
};
export default Body;
