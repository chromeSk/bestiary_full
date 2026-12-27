import { Link } from "react-router" 

function HomePage() {
    return  <main className="page center">
                <p className="big-emoji">✨</p>
                <h1>Бестіарій</h1>
                <p>Магічні звірі зі світу Гаррі Поттера: від гіпогрифа до василіска. У кожного звіра своя сторінка і своя адреса.</p>
                <Link to="/beasts" className="btn">Open Bestiariy</Link>
            </main>
}

export default HomePage