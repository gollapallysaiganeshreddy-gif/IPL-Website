function PointsTable(){

const table=[
{team:"CSK",matches:10,points:16},
{team:"MI",matches:10,points:14},
{team:"RCB",matches:10,points:12},
{team:"KKR",matches:10,points:10},
{team:"KIXP",matches:10,points:8}
]

return(

<div className="container">

<h1>Points Table</h1>

<table>

<thead>
<tr>
<th>Team</th>
<th>Matches</th>
<th>Points</th>
</tr>
</thead>

<tbody>

{table.map((t,index)=>(
<tr key={index}>
<td>{t.team}</td>
<td>{t.matches}</td>
<td>{t.points}</td>
</tr>
))}

</tbody>

</table>

</div>
)
}

export default PointsTable