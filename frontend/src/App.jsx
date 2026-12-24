
import "./App.css";

import { Routes, Route } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

import Navbar from "./components/Navbar/Navbar";

import Login from "./pages/Login";
import Register from "./pages/Register";
import PracticePage from "./pages/PracticePage";
import Dashboard from "./pages/Dashboard";
import LandingPage from "./pages/LandingPage";
import Profile from "./pages/Profile";

function App() {
    return (
        <>
            <Navbar />

            <Routes>

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <LandingPage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/practice"
                    element={
                        <ProtectedRoute>
                            <PracticePage />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute>
                            <Profile />
                        </ProtectedRoute>
                    }
                />

            </Routes>
        </>
    );
}

export default App;
