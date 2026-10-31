import 'bootstrap/dist/css/bootstrap.min.css'
import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import App from './App';
import Home from './pages/home.tsx';
import About from './pages/about.tsx';
import Beat from './pages/beat.tsx';
import Subscription from "./pages/subscription.tsx";
import Artist from "./pages/artist.tsx";
import Product from "./pages/product.tsx";
import Join from "./pages/join.tsx";
import PasswordReset from "./pages/password-reset.tsx";
import ThemeSelector from "./components/ThemeSelector.tsx";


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
        path: "/join",
        element: <Join />,
    },
    {
        path: "/password-reset",
        element: <PasswordReset />,
    },
    {
        path: "/beat",
        element: <Beat />,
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