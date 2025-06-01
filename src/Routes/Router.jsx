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
import PrivateRoute from "../Provider/PrivateRoute";
import UpdateTask from "../Components/UpdateTask";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Root />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: "/register",
                element: <Register />,
            },
            {
                path: "/login",
                element: <Login />,
            },
            {
                path: "/browse-task",
                element: <BrowseTask />,
            },
            {
                path: "/add-task",
                Component:() => (
                    <PrivateRoute>
                        <AddTask />
                    </PrivateRoute>
                )
            },
            {
                path: "/posted-task",
                Component:() => (
                    <PrivateRoute>
                        <PostedTask />
                    </PrivateRoute>
                )
            },
            {
                path: "task/:id",
                Component:() => (
                    <PrivateRoute>
                        <TaskDetails />
                    </PrivateRoute>
                )
            },
         {
                path: "update-task/:id",
                Component:() => (
                    <PrivateRoute>
                       <UpdateTask />
                    </PrivateRoute>
                )
            }
            
        ],
    },
    {
        path: "/*",
        element: <ErrorPage />
    },
]);
export default router;