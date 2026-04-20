import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Signin = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
    };

    const handlePasswordChange = (e) => {
        setPassword(e.target.value);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (email === "d@gmail.com" && password == "123") {
            const user = {
                name: "debanjan",
                email: "d@gmail.com",
                city: "kolkata",
                isAdmin: false,
            }
            localStorage.setItem("userData", JSON.stringify({
                user,
                isSignedIn: true
            }))
            window.dispatchEvent(new Event("storage"));
            const path = user.isAdmin ? "/dashboard/admin/profile" :
            "/dashboard/user/profile"
            navigate(path, { state: user })
        } else {
            toast.error("Email and password do not match")
            navigate("/signin")
        }

    };

    return (
        <div className="signin-container">
            <h2>user sign in</h2>
            <form action="" onSubmit={handleSubmit} className="signin-form">
                <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="email"
                    onChange={handleEmailChange}
                />
                <input
                    type="password"
                    id="password"
                    name="password"
                    placeholder="password"
                    onChange={handlePasswordChange}
                />
                <button>Sign In</button>
            </form>
        </div>
    );
};

export default Signin;