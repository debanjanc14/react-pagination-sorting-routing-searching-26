import React from "react";
import { Outlet } from "react-router-dom";
import Signin from "../pages/Signin";

const AdminRoute = () => {
  const isSignedIn = true;
  const isAdmin = true;

  return isSignedIn && isAdmin ? <Outlet /> : <Signin />;
};

export default AdminRoute;