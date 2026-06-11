import {Routes,Route} from "react-router-dom"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import Teams from "./pages/Teams"
import Players from "./pages/Players"
import PointsTable from "./pages/PointsTable"
import Tickets from "./pages/Tickets"

function App(){

return(
<div className="app-shell">

<Navbar/>

<main className="app-content">
<Routes>
<Route path="/" element={<Home/>}/>
<Route path="/teams" element={<Teams/>}/>
<Route path="/players" element={<Players/>}/>
<Route path="/points" element={<PointsTable/>}/>
<Route path="/tickets" element={<Tickets/>}/>
</Routes>
</main>

<Footer/>

</div>
)
}

export default App
