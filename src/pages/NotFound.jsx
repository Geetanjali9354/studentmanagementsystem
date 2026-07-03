import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/NotFound.css";

function NotFound() {

    const navigate = useNavigate();

    return (

        <div className="notfound-container">

            <h1>404</h1>

            <h2>Page Not Found</h2>

            <p>
                Sorry! The page you are looking for doesn't exist.
            </p>

            <button onClick={() => navigate("/dashboard")}>
                Go to Dashboard
            </button>

        </div>

    );

}

export default NotFound;