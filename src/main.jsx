import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import './index.css'
import App from './App.jsx'
import Home from './pages/Home.jsx';
import Products from './pages/Products.jsx';
import Contact from './pages/Contact.jsx';
import About from './pages/About.jsx';
import Header from './layout/Header.jsx';
import Signin from './pages/Signin.jsx';
import ProductDetails from './components/ProductDetails.jsx';
import UserProfile from './components/user/UserProfile.jsx';
import UserOrder from './components/user/UserOrder.jsx';
import ProtectedRoutes from './routes/ProtectedRoutes.jsx';
import AdminRoute from './routes/AdminRoute.jsx';
import AdminProducts from "./components/admin/AdminProducts.jsx"
import AdminProfile from "./components/admin/AdminProfile.jsx"
import Signout from './pages/Signout.jsx';



const router = createBrowserRouter([
  {
    path: "/",
    element: <Header />,
    children: [
      {
        path: "/",
        element: <Products />,
      },
      {
        path: "/signin",
        element: <Signin />
      },
            {
        path: "/signout",
        element: <Signout />
      },
      {
        path: "/products/:id",
        element: <ProductDetails />,
      },
      {
        path: "/contact",
        element: <Contact />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/dashboard/user",
        element: <ProtectedRoutes />,
        children: [
          {
            path: "profile",
            element: <UserProfile />
          },
          {
            path: "orders",
            element: <UserOrder />
          }
        ]
      },
      {
        path: "/dashboard/admin",
        element: <AdminRoute />,
        children: [
          {
            path: "products",
            element: <AdminProducts />
          },
          {
            path: "profile",
            element: <AdminProfile />
          }
        ]
      },
    ]
  },

]);

createRoot(document.getElementById('root')).render(
  <>
    <RouterProvider router={router} />
  </>,
)
