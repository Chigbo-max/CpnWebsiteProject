import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home/Home";
import Courses from "../pages/Courses/Courses";
import Resources from "../pages/Resources/ResourcesLanding";
import Events from "../pages/Events/Events";
import Listen from "../pages/Listen/Listen";
import Blog from "../pages/Blog/Blog"
import BlogPost from "../pages/Blog/BlogPost"
import AdminDashboard from "../pages/Admin/AdminDashboard"
import About from "../pages/About/About"
import ContactUs from "../pages/ContactUs/ContactUs"
import Layout from "../components/Layout";
import NotFound from "../pages/Error/NotFound";
import EventCreate from "../pages/Admin/EventCreate";
import EventDetail from "../pages/Events/EventDetail";
import EventRegistrations from "../pages/Admin/EventRegistrations";
import AdminEvents from '../pages/Admin/Events';
import EventEdit from '../pages/Admin/EventEdit';
import AdminLogin from '../pages/Admin/AdminLogin';
import RequireAdminAuth from '../pages/Admin/RequireAdminAuth';
import AdminProfile from '../pages/Admin/AdminProfile';
import AdminForgotPassword from '../pages/Admin/AdminForgotPassword';
import AdminResetPassword from '../pages/Admin/AdminResetPassword';
import AdminSecuritySettings from '../pages/Admin/AdminSecuritySettings';
import Terms from '../pages/Legal/Terms';
import Privacy from '../pages/Legal/Privacy';
import DoingLeadershipDifferently from '../pages/Courses/DoingLeadershipDifferently.jsx';
import DoingWorkDifferently from '../pages/Courses/DoingWorkDifferently.jsx';
import UserRegistration from '../pages/UserRegistration/UserRegistration.jsx';
import Community from '../pages/Community/Community.jsx';
import Join from '../pages/Join/Join.jsx';
import Partner from '../pages/Partner/Partner.jsx';
import routePaths from './routePaths.js';

const BrowserRouter = createBrowserRouter(
    [{
        path: routePaths.home,
        element: <Layout />,
        children: [
        { path: routePaths.home, element: <Home /> },
        { path: routePaths.insideBlog, element: <Blog /> },
        { path: routePaths.blogPost, element: <BlogPost /> },
        { path: routePaths.read, element: <Blog /> },
        { path: routePaths.resources, element: <Resources /> },
        { path: routePaths.listen, element: <Listen /> },
        { path: routePaths.resourceRead, element: <Blog /> },
        { path: routePaths.events, element: <Events /> },
        { path: routePaths.eventDetail, element: <EventDetail /> },
        { path: routePaths.about, element: <About /> },
        { path: routePaths.community, element: <Community /> },
        { path: routePaths.join, element: <Join /> },
        { path: routePaths.partner, element: <Partner /> },
        { path: routePaths.contactUs, element: <ContactUs /> },
        { path: routePaths.register, element: <UserRegistration /> },
        { path: routePaths.terms, element: <Terms /> },
        { path: routePaths.privacy, element: <Privacy /> },
        { path: routePaths.adminLogin, element: <AdminLogin /> },
        { path: routePaths.adminForgotPassword, element: <AdminForgotPassword /> },
        { path: routePaths.adminResetPassword, element: <AdminResetPassword /> },
        { path: routePaths.adminProfile, element: <RequireAdminAuth><AdminProfile /></RequireAdminAuth> },
        { path: routePaths.admin, element: <RequireAdminAuth><AdminDashboard /></RequireAdminAuth> },
        { path: routePaths.adminEventCreate, element: <RequireAdminAuth><EventCreate /></RequireAdminAuth> },
        { path: routePaths.adminEventRegistrations, element: <RequireAdminAuth><EventRegistrations /></RequireAdminAuth> },
        { path: routePaths.adminEvents, element: <RequireAdminAuth><AdminEvents /></RequireAdminAuth> },
        { path: routePaths.adminEventEdit, element: <RequireAdminAuth><EventEdit /></RequireAdminAuth> },
        { path: routePaths.adminSecurity, element: <RequireAdminAuth><AdminSecuritySettings /></RequireAdminAuth> },
        { path: routePaths.notFound, element: <NotFound /> }
        ]
    }]
)

export default BrowserRouter
