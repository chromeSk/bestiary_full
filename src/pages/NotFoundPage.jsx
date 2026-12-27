import { Link } from "react-router"
function NotFoundPage() {
    return <main className="page center">
        <p>Такої Сторінки немає</p>
        <Link to="/" className="btn">Go Home</Link>
    </main>
}

export default NotFoundPage