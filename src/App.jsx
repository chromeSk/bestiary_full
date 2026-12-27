import {Routes, Route} from "react-router"
import Layout from "./components/Layout"
import HomePage from "./pages/HomePage"
import BeastsPage from "./pages/Beasts"
import NotFoundPage from "./pages/NotFoundPage"

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/beasts" element={<BeastsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>  
    </Routes>
  )
}

export default App
