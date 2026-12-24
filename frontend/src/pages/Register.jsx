import { useState } from "react";
import { Link } from "react-router-dom";
import "./Auth.css";

import {useNavigate} from "react-router-dom";

import {registerUser} from "../services/authService";


function Register() {
    const[name,setName]=useState("");

const[email,setEmail]=useState("");

const[password,setPassword]=useState("");

const navigate=useNavigate();

    const handleRegister=async(e)=>{

    e.preventDefault();

    try{

        await registerUser({

            name,

            email,

            password

        });

        alert("Registration Successful!");

        navigate("/login");

    }

    catch(err){

        alert(

            err.response?.data?.detail ||

            "Registration Failed"

        );

    }

};


    return (

        <div className="auth-page">

            <div className="auth-card">

                <h1>Create Account</h1>

                <p>Start practicing AI interviews today.</p>

                <form onSubmit={handleRegister}>

                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button>

                        Register

                    </button>

                </form>

                <p className="bottom-text">

                    Already have an account?

                    <Link to="/login">

                        Login

                    </Link>

                </p>

            </div>

        </div>

    );

}

export default Register;