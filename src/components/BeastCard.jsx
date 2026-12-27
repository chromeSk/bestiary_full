import { Link } from "react-router"
function BeastCard({beast}) {
    return <Link to={`/beasts/${beast.id}`} className="card">
        <span className="card-emoji">{beast.emoji}</span>
        <span className="card-name">{beast.name}</span>
        <span className="card-id">{beast.id}</span>
    </Link>
}

export default BeastCard