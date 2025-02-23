import 'bootstrap/dist/css/bootstrap.min.css'
import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import App from './App.tsx'
import {createBrowserRouter, RouterProvider,} from "react-router-dom";
import Home from './pages/Home.tsx';
import About from './pages/About.tsx';
import Bit from './pages/Bit.tsx';
import Subscription from "./pages/Subscription.tsx";
import Artist from "./pages/Artist.tsx";
import Product from "./pages/Product.tsx";


const router = createBrowserRouter([
    {
        path: "",
        element: <App />,
    },
    {
        path: "/home",
        element: <Home />,
    },
    {
        path: "/bit",
        element: <Bit />,
    },
    {
        path: "/about",
        element: <About />
    },
    {
        path: "/subscription",
        element: <Subscription />,
    },
    {
        path: "/artist",
        element: <Artist />,
    },
    {
        path: "/product",
        element: <Product />,
    }
]);

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>,
)