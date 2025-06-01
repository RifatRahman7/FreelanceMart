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
                element: <Home />,
                hydrateFallbackElement: <div className="flex items-center"><span className="loading loading-bars loading-xl"></span></div>,
            },
            {
                path: "/register",
                element: <Register />,
                hydrateFallbackElement: <div className="flex items-center"><span className="loading loading-bars loading-xl"></span></div>,
            },
            {
                path: "/login",
                element: <Login />,
                hydrateFallbackElement: <div className="flex items-center"><span className="loading loading-bars loading-xl"></span></div>,
            },
            {
                path: "/browse-task",
                element: <BrowseTask />,
                hydrateFallbackElement: <div className="flex items-center"><span className="loading loading-bars loading-xl"></span></div>,
            },
            {
                path: "/add-task",
                element: <AddTask />,
                hydrateFallbackElement: <div className="flex items-center"><span className="loading loading-bars loading-xl"></span></div>,
            },
            {
                path: "/posted-task",
                element: <PostedTask />
            },
            {
                path: "task/:id",
                element: <TaskDetails />,
                hydrateFallbackElement: <div className="flex items-center"><span className="loading loading-bars loading-xl"></span></div>,
            },
        ],
    },
    {
        path: "/*",
        element: <ErrorPage />
    },
]);
export default router;