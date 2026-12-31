
import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import Features from "../pages/Features/Features";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Stations from "../pages/Stations/Stations";
import Dashboard from "../pages/Dashboard/Dashboard";
import ProtectedRoute from "./ProtectedRoute";
import Batteries from "../pages/batteries/Batteries";
import ReservationHistory from "../pages/History/History";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                path: "/",
                element: <Home />
            },
            {
                path: "/about",
                element: <About />
            },
            {
                path: "/features",
                element: <Features />
            },
            {
                path: "/login",
                element: <Login />
            },
            {
                path: "/register",
                element: <Register />
            },
            {
                element: <ProtectedRoute />,
                children: [
                    {
                        path: "/dashboard",
                        element: <Dashboard />
                    },
                    {
                        path: "/stations",
                        element: <Stations />
                    },
                    {
                        path: "/batteries",
                        element: <Batteries />
                    },
                    {
                        path: "/history",
                        element: <ReservationHistory />
                    }
                ]
            }
        ]
    }
]);

export default router;
