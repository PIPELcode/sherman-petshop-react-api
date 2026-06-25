import { createBrowserRouter, RouterProvider, ScrollRestoration } from 'react-router-dom';

import Layout from '../components/Layout/Layout';
import Home from '../components/Pages/Home/Home';
import Cart from "../components/Pages/Cart/Cart";
import Access from '../components/Pages/Access/Access';
import Catalog from '../components/Pages/Catalog/Catalog';
import Contact from '../components/Pages/Contact/Contact';
import MoreAboutUs from '../components/Pages/MoreAboutUs/MoreAboutUs';
import ProtectedRoute from '../components/ProtectedRoute/ProtectedRoute';


const router = createBrowserRouter([
    {
        path: "/",
        element: (
            <>
                <ScrollRestoration />
                <Layout />
            </>
        ),
        children: [
            {
                index: true, 
                element: <Home />,
            },
            {
                path: "contact",
                element: <Contact />,
            },
            {
                path: "catalog",
                element: <Catalog />,
            },
            {
                path: "access",
                element: <Access />,
            },
            {
                path: "cart",
                element:(
                    <ProtectedRoute>
                        <Cart />
                    </ProtectedRoute>
                ),
            },
            {
                path: "more-about-us",
                element: <MoreAboutUs />,
            },
            {
                path: "*",
                element: <h1>404 Not Found</h1>,
            }
        ],
    },
]);


const Routes = () => {
    return <RouterProvider router={router} />;
};

export default Routes;