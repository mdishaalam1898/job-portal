import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Home from "../pages/Home";
import PostJob from "../pages/PostJob";
import MyJobs from "../pages/MyJobs";
import EditJob from "../pages/EditJob";
import SalaryPage from "../pages/SalaryPage";
import JobDetails from "../pages/JobDetails";
import Login from "../components/Login";
import SignUp from "../components/SignUp";
import PrivateRoute from "../routes/PrivateRoute";
import Profile from "../pages/Profile";
import MyApplications from "../pages/MyApplications";


const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      //  Public
      { path: "/", element: <Home /> },
      { path: "/job/:id", element: <JobDetails /> },
      { path: "/salary", element: <SalaryPage /> },
      { path: "/login", element: <Login /> },
      { path: "/signup", element: <SignUp /> },

  
      {
        path: "/post-job",
        element: (
          <PrivateRoute>
            <PostJob />
          </PrivateRoute>
        ),
      },
      {
        path: "/my-job",
        element: (
          <PrivateRoute>
            <MyJobs />
          </PrivateRoute>
        ),
      },
      {
        path: "/edit-job/:id",
        element: (
          <PrivateRoute>
            <EditJob />
          </PrivateRoute>
        ),
      },
      {
        path: "/profile",
        element: (
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        ),
      },
      {
        path: "/my-applications",
        element: (
          <PrivateRoute>
            <MyApplications />
          </PrivateRoute>
        ),
      },
      {
        path: "/profile",
        element: (
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        ),
      },

    ],
  },
]);

export default router;
