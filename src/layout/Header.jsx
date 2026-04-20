import React, { useEffect, useState } from 'react'
import { Outlet, Link } from 'react-router'
 import { ToastContainer, toast } from 'react-toastify';

const Header = () => {

    const [isSignedIn, setIsSignedIn] = useState(false);

   const syncAuth = () => {
    const userData = JSON.parse(localStorage.getItem("userData") || "null");
    setIsSignedIn(!!userData?.isSignedIn);
  };

  useEffect(() => {
    syncAuth();                         
    window.addEventListener("storage", syncAuth);
    return () => window.removeEventListener("storage", syncAuth);
  }, []);

    return (
        <>
            <header className="navbar">
                <div className="navbar_brand">
                    <Link to="/">my app</Link>
                </div>
                <nav className="navbar_links">
                    <ul>
                        {isSignedIn ? (
                            <li><Link to="/signout">Signout</Link></li>
                        ) : (
                            <li><Link to="/signin">SignIn</Link></li>
                        )}
                        <li><Link to="/contact">Contact</Link></li>
                        <li><Link to="/About">About</Link></li>
                    </ul>
                </nav>
            </header>
            <ToastContainer />
            <Outlet />
        </>
    )
}

export default Header
