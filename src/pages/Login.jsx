import { useNavigate } from "react-router-dom";
import '../styles/login.css';
function Login(){

    const navigate=useNavigate();

    const handleLogin=()=>{

        navigate("/Dashboard");

    }

    return(

        <div className="login-container">

            <div className="login-box">

                <h1>Student Management</h1>

                <input
                type="email"
                placeholder="Enter Email"
                />

                <input
                type="password"
                placeholder="Enter Password"
                />

                <button onClick={handleLogin}>

                    Login

                </button>

            </div>

        </div>

    )

}

export default Login;