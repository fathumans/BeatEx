import 'bootstrap/dist/css/bootstrap.min.css'
import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {createBrowserRouter, RouterProvider,} from "react-router-dom";
import App from './App';
import Home from './pages/Home.tsx';
import About from './pages/About.tsx';
import Beat from './pages/Beat.tsx';
import Subscription from "./pages/Subscription.tsx";
import Artist from "./pages/Artist.tsx";
import Product from "./pages/Product.tsx";
import Join from "./pages/Join.tsx";


const router = createBrowserRouter([
    {
        path: "",
        element: <App />,
    },
    {
        path: "/Home",
        element: <Home />,
    },
    {
        path: "/Join",
        element: <Join />,
    },
    {
        path: "/Beat",
        element: <Beat />,
    },
    {
        path: "/about",
        element: <About />
    },
    {
        path: "/Subscription",
        element: <Subscription />,
    },
    {
        path: "/Artist",
        element: <Artist />,
    },
    {
        path: "/Product",
        element: <Product />,
    }
]);

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>,
)