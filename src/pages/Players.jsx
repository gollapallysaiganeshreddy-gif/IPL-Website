import {useState} from "react"
import players from "../data/Players"
import PlayerCard from "../components/PlayerCard"

function Players(){
const [searchTerm,setSearchTerm] = useState("")
const featuredPlayers = players
.slice(0,12)
.filter((player)=>player.name.toLowerCase().includes(searchTerm.toLowerCase()))

return(

<div className="container">

<h1>Players</h1>

<div className="search-bar-wrapper">
<input
type="text"
value={searchTerm}
onChange={(event)=>setSearchTerm(event.target.value)}
placeholder="Search player by name"
className="search-input"
/>
</div>

<div className="grid">

{featuredPlayers.map((player)=>(
<PlayerCard key={player.id} player={player}/>
))}

</div>

{featuredPlayers.length===0 && (
<p className="search-empty">No player found for that letter.</p>
)}

</div>

)
}

export default Players
