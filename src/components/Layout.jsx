import { NavLink, Outlet } from "react-router"

function Layout() {
    return <>
        <header className="header">
            <span className="logo">✨ Бестіарій</span>
            <nav className="nav">
                <NavLink to="/">Home</NavLink>
                <NavLink to="/beasts">Beasts</NavLink>
                <NavLink to="/battle/1/2">Battle</NavLink>
            </nav>
        </header>
        <Outlet />
    </>
}

export default Layout