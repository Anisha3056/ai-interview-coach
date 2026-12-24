import { useState } from "react";

import {
    Link,
    useNavigate
} from "react-router-dom";

import {
    loginUser
} from "../services/authService";

import "./Auth.css";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await loginUser({ email, password });
            localStorage.setItem("token", response.access_token);
            navigate("/");
        } catch {
            alert("Invalid Credentials");
        }
    };

    return (

        <div className="auth-page">

            <div className="auth-card">

                <h1>Welcome Back</h1>

                <p>Sign in to continue your interview practice.</p>

                <form onSubmit={handleLogin}>

    <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) =>
            setEmail(e.target.value)
        }
    />

    <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
            setPassword(e.target.value)
        }
    />

    <button>

        Login

    </button>

</form>

                <p className="bottom-text">

                    Don't have an account?

                    <Link to="/register">

                        Register

                    </Link>

                </p>

            </div>

        </div>

    );

}

export default Login;