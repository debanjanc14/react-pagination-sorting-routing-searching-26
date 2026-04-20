import React from "react";
import { Outlet } from "react-router"
import Signin from "../pages/Signin";


const ProtectedRoutes = () => {
        const userData = JSON.parse(localStorage.getItem("userData") || "null");
        return userData?.isSignedIn ? <Outlet /> : <Signin />;
    };


export default ProtectedRoutes;