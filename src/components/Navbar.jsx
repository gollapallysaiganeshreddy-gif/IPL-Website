import {Link} from "react-router-dom"

function Navbar(){
return(
<div className="navbar">

<h2 className="logo">IPL Dashboard</h2>

<div className="nav-links">
<Link to="/">Home</Link>
<Link to="/teams">Teams</Link>
<Link to="/players">Players</Link>
<Link to="/points">Points Table</Link>
<Link to="/tickets">Book Tickets</Link>
</div>

</div>
)
}

export default Navbar
