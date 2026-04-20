import { useEffect } from "react";
import { useNavigate } from "react-router";

const Signout = () => {
    const navigate = useNavigate();

    useEffect(() => {
        localStorage.removeItem("userData");

        window.dispatchEvent(new Event("storage"));

        navigate("/signin");
    }, [navigate]);

    return null;
};

export default Signout;
