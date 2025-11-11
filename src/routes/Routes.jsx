import { createBrowserRouter } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import Home from "../pages/Home";
import ShopByCategory from "../components/ShopByCategory";
import Register from "../pages/Register";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../pages/Login";
import Details from "../pages/Details";
import PrivateRouter from "../providers/PrivateRouter";
import Profile from "../pages/Profile";
import ForgotPassword from "../pages/ForgotPassword";
import ErrorPage from "../pages/ErrorPage";
import SwiperSlider from "../components/SwiperSlider";
import Wishlist from "../pages/Wishlist";
import Loading from "../pages/Loading";


const router = createBrowserRouter([
    {
        path: '/',
        Component: HomeLayout,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: '/category/:id',
                Component: ShopByCategory,
                loader: () => fetch('/toys.json'),
                hydrateFallbackElement: <Loading></Loading>
            }
        ]
    },
    {
        path: '/auth',
        Component: AuthLayout,
        children: [
            {
                path: '/auth/register',
                Component: Register
            },
            {
                path: '/auth/login',
                Component: Login
            },
            {
                path: '/auth/profile',
                element: <PrivateRouter><Profile></Profile> </PrivateRouter>
            },
            {
                path: '/auth/forgot-password',
                Component: ForgotPassword
            }
        ]
    },
    {
        path: '/details/:id',
        element: <PrivateRouter><Details></Details> </PrivateRouter>
    },
    {
        path: '*',
        Component: ErrorPage
    },
    {
        path: '/swiper',
        Component: SwiperSlider
    },
    {
        path: '/wishlist',
        element: <PrivateRouter><Wishlist></Wishlist> </PrivateRouter>,
        loader: () => fetch('/toys.json'),
        hydrateFallbackElement: <Loading></Loading>
    }
]);


export default router;