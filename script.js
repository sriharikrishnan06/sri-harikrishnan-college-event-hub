const events=[

{
name:"Hackathon",
date:"April 10",
desc:"24 hour coding challenge",
venue:"Main Auditorium",
time:"10 AM",
organizer:"CSE Department"
},

{
name:"AI Workshop",
date:"April 15",
desc:"Hands-on AI learning session",
venue:"Lab 3",
time:"11 AM",
organizer:"AI Club"
},

{
name:"Coding Contest",
date:"April 20",
desc:"Competitive programming event",
venue:"Computer Lab",
time:"9 AM",
organizer:"Coding Club"
}

];


const container=document.getElementById("eventsContainer");

const select=document.getElementById("eventSelect");

events.forEach((e,i)=>{

let card=document.createElement("div");

card.classList.add("event-card");

card.innerHTML=`

<h3>${e.name}</h3>
<p><b>Date:</b> ${e.date}</p>
<p>${e.desc}</p>

<button onclick="showDetails(${i})">
View Details
</button>

`;

container.appendChild(card);


let option=document.createElement("option");

option.text=e.name;

select.add(option);

});


function showDetails(i){

document.getElementById("modal").style.display="block";

document.getElementById("eventTitle").innerText=events[i].name;

document.getElementById("eventDate").innerText="Date: "+events[i].date;

document.getElementById("eventDesc").innerText="Description: "+events[i].desc;

document.getElementById("eventVenue").innerText="Venue: "+events[i].venue;

document.getElementById("eventTime").innerText="Time: "+events[i].time;

document.getElementById("eventOrg").innerText="Organizer: "+events[i].organizer;

}


document.getElementById("close").onclick=function(){

document.getElementById("modal").style.display="none";

}


function scrollEvents(){

document.getElementById("events").scrollIntoView({
behavior:"smooth"
});

}



const form=document.getElementById("form");

form.addEventListener("submit",function(e){

e.preventDefault();

let email=document.getElementById("email").value;

let phone=document.getElementById("phone").value;

let agree=document.getElementById("agree").checked;

let success=document.getElementById("successMessage");

let emailPattern=/^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

let phonePattern=/^[0-9]{10}$/;


if(!email.match(emailPattern)){

success.innerText="❌ Enter valid email";

return;

}


if(!phone.match(phonePattern)){

success.innerText="❌ Enter valid phone number";

return;

}


if(!agree){

success.innerText="❌ Please confirm details";

return;

}


success.innerText="✅ Registration Successful!";

form.reset();

});