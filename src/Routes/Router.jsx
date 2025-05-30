import { createBrowserRouter } from "react-router";
import Root from "../Layout/Root";
import Register from "../Components/Register";
import Home from "../Components/Home";
import Login from "../Components/Login";
import ErrorPage from "../Components/ErrorPage";
import BrowseTask from "../Components/BrowseTask";
import AddTask from "../Components/AddTask";
import PostedTask from "../Components/PostedTask";
import TaskDetails from "../Components/TaskDetails";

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
            {
                path: "/browse-task",
                element: <BrowseTask />
            },
            {
                path: "/add-task",
                element: <AddTask />
            },
            {
                path: "/posted-task",
                element: <PostedTask />
            },
            {
                path: "task/:id",
                element: <TaskDetails />
            },
        ],
    },
    {
        path: "/*",
        element: <ErrorPage />
    },
]);
export default router;