import teams from "../data/teams"
import TeamCard from "../components/TeamCard"

function Teams(){

return(
<div className="container">

<h1>IPL Teams</h1>

<div className="grid">

{teams.map((team,index)=>(
<TeamCard key={index} team={team}/>
))}

</div>

</div>
)
}

export default Teams