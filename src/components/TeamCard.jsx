function TeamCard({team}){

return(
<div className="team-card">

<img src={team.logo} alt={team.name} className="team-logo"/>

<h3>{team.name}</h3>
<p>Captain: {team.captain}</p>

</div>
)
}

export default TeamCard
