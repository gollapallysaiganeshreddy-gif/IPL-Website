import {useState} from "react"

const matches=[
{
id:"csk-mi",
name:"Chennai Super Kings vs Mumbai Indians",
venue:"M. A. Chidambaram Stadium, Chennai",
date:"12 June 2026",
price:1499
},
{
id:"rcb-kkr",
name:"Royal Challengers Bengaluru vs Kolkata Knight Riders",
venue:"M. Chinnaswamy Stadium, Bengaluru",
date:"16 June 2026",
price:1299
},
{
id:"kxip-csk",
name:"Kings XI Punjab vs Chennai Super Kings",
venue:"PCA Stadium, Mohali",
date:"20 June 2026",
price:999
},
{
id:"mi-rcb",
name:"Mumbai Indians vs Royal Challengers Bengaluru",
venue:"Wankhede Stadium, Mumbai",
date:"24 June 2026",
price:1599
}
]

const stands=[
"Premium Pavilion",
"North Stand",
"South Stand",
"Family Stand"
]

function Tickets(){
const [selectedMatch,setSelectedMatch] = useState(matches[0].id)
const [stand,setStand] = useState(stands[0])
const [tickets,setTickets] = useState(1)
const [fanName,setFanName] = useState("")
const [email,setEmail] = useState("")
const [isBooked,setIsBooked] = useState(false)

const match = matches.find((item)=>item.id===selectedMatch)
const total = match.price * tickets

function handleSubmit(event){
event.preventDefault()
setIsBooked(true)
}

return(
<div className="container ticket-page">

<div className="ticket-hero">
<p className="ticket-kicker">Match day is calling</p>
<h1>Book Your IPL Ticket</h1>
<p>
Choose your favourite match, pick a stand and reserve your seats for an unforgettable stadium experience.
</p>
</div>

<div className="ticket-layout">

<form className="ticket-form" onSubmit={handleSubmit}>

<label>
Fan Name
<input
type="text"
value={fanName}
onChange={(event)=>setFanName(event.target.value)}
placeholder="Enter your name"
required
/>
</label>

<label>
Email
<input
type="email"
value={email}
onChange={(event)=>setEmail(event.target.value)}
placeholder="you@example.com"
required
/>
</label>

<label>
Favourite Match
<select value={selectedMatch} onChange={(event)=>setSelectedMatch(event.target.value)}>
{matches.map((item)=>(
<option key={item.id} value={item.id}>{item.name}</option>
))}
</select>
</label>

<label>
Stand
<select value={stand} onChange={(event)=>setStand(event.target.value)}>
{stands.map((item)=>(
<option key={item} value={item}>{item}</option>
))}
</select>
</label>

<label>
Number of Tickets
<input
type="number"
min="1"
max="10"
value={tickets}
onChange={(event)=>setTickets(Number(event.target.value))}
required
/>
</label>

<button className="book-btn" type="submit">Book Ticket</button>

</form>

<div className="ticket-summary">
<h2>Booking Summary</h2>
<p><span>Match:</span> {match.name}</p>
<p><span>Date:</span> {match.date}</p>
<p><span>Venue:</span> {match.venue}</p>
<p><span>Stand:</span> {stand}</p>
<p><span>Tickets:</span> {tickets}</p>
<h3>Total: ₹{total.toLocaleString("en-IN")}</h3>

{isBooked && (
<div className="booking-success">
<strong>Ticket booked successfully!</strong>
<p>{fanName}, your {tickets} ticket booking details were sent to {email}.</p>
</div>
)}
</div>

</div>

</div>
)
}

export default Tickets
