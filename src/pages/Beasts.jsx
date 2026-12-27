import BeastCard from "../components/BeastCard"
import { beasts } from "../beasts"
function BeastsPage() {
    return <main className="page">
        <h1>Усі Звірі</h1>
        <div className="grid">
            {beasts.map((beast) => {
                return <BeastCard beast={beast} key={beast.id} />    
            })}
        </div>
    </main>
}

export default BeastsPage