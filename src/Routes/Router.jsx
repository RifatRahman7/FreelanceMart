import { createBrowserRouter } from "react-router-dom";
import Root from "../Layout/Root";
import Register from "../Components/Register";
import Home from "../Components/Home";
import Login from "../Components/Login";
import ErrorPage from "../Components/ErrorPage";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Root />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "/register",
                element: <Register />
            },
            {
                path: "/login",
                element: <Login />
            },
        ],
    },
    {
        path: "*/",
        element: <ErrorPage />
    }
]);
export default router;