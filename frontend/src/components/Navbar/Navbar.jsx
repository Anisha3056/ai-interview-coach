import "./Navbar.css";

import { NavLink,Link, useNavigate } from "react-router-dom";

import { useTheme } from "../../context/ThemeContext";

function Navbar() {
    const token = localStorage.getItem("token");
    const navigate = useNavigate();
    const handleLogout = () => {

    localStorage.removeItem("token");

    navigate("/login");

};

    const {

        theme,

        toggleTheme

    } = useTheme();

    return (

        <nav className="navbar">

            <div className="logo">
                <Link to="/">

                AI Interview Coach
                </Link>

            </div>

            <div className="nav-links">

    {
        token ? (

            <>

                <NavLink to="/dashboard">
                    Dashboard
                </NavLink>

                <NavLink to="/">
                    Practice
                </NavLink>

                <NavLink to="/profile">
                    Profile
                </NavLink>

            </>

        ) : (

            <>

                <Link to="/login">
                    Login
                </Link>

                <Link to="/register">
                    Register
                </Link>

            </>

        )
    }

</div>
            <div className="navbar-actions">

    {
        token && (

            <button
                className="logout-btn"
                onClick={handleLogout}
            >

                Logout

            </button>

        )
    }

    <button
        className="theme-btn"
        onClick={toggleTheme}
    >

        {
            theme === "dark"
                ? "☀️"
                : "🌙"
        }

    </button>

</div>

        </nav>

    );

}

export default Navbar;