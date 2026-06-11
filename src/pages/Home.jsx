import {Link} from "react-router-dom"

function Home(){

return(

<div className="container">

<h1>🏏 IPL Dashboard</h1>

<p>
Welcome to the Indian Premier League website.
Explore teams, players and points table.
</p>

<div className="home-buttons">

<Link to="/teams">
<button className="home-btn">View Teams</button>
</Link>

<Link to="/players">
<button className="home-btn">View Players</button>
</Link>

<Link to="/points">
<button className="home-btn">Points Table</button>
</Link>

<Link to="/tickets">
<button className="home-btn">Book Tickets</button>
</Link>

</div>

<div className="featured-teams">

<h2>Popular Teams</h2>

<ul>

<li>Chennai Super Kings</li>
<li>Mumbai Indians</li>
<li>Royal Challengers Bengaluru</li>

</ul>

</div>

</div>

)

}

export default Home
