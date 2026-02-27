import { Link, Outlet } from "react-router"
import "./layout.css"

const Layout = () => {

    return (
        <div className="container">
            <nav>
                <h4>housesSearch</h4>
                <ul>
                    <li>
                        <Link>Главная</Link>
                    </li>
                </ul>
            </nav>
            <main><Outlet /></main>
            <footer>2025</footer>
        </div>
        
    )
}

export default Layout