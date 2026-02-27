import { createBrowserRouter } from "react-router-dom"
import Layout from "../pages/Layout/layout"
import SearchPage from "../pages/SearchPage/SearchPage"
import HouseDetails from "../pages/HouseDetails/HouseDetails"
// import MovieDetails from "../pages/MovieDetails/MovieDetails"

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                index: true,
                element: <SearchPage />
            },
            {
                path: "house/:name",
                element: <HouseDetails />
            }
        ]
    }
])