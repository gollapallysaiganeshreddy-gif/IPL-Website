import {useState} from "react"

function PlayerCard({player}){
const [showFeatures,setShowFeatures] = useState(false)
const imageStyle = {
objectFit: player.imageFit || "cover",
objectPosition: player.imagePosition || "center top"
}

return(
<div className="player-card">

<img
src={player.image}
alt={player.name}
className="player-image"
style={imageStyle}
/>

<h3>{player.name}</h3>

<label className="feature-toggle">
<input
type="checkbox"
checked={showFeatures}
onChange={()=>setShowFeatures((value)=>!value)}
/>
<span className="feature-slider"></span>
<span className="feature-toggle-text">
{showFeatures ? "Hide Features" : "Show Features"}
</span>
</label>

{showFeatures && (
<div className="player-features">
<p>Team: {player.team}</p>
<p>Role: {player.role}</p>
<p>Runs: {player.runs}</p>
<p>Matches: {player.matches}</p>
</div>
)}

</div>
)
}

export default PlayerCard
