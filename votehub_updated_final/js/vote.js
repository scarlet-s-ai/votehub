document.getElementById("voteForm").addEventListener("submit", function(e){
e.preventDefault();

let selected = document.querySelector('input[name="candidate"]:checked');

if(!selected){
alert("Select a candidate");
return;
}

if(localStorage.getItem("voted")){
alert("You already voted!");
return;
}

DB.castVote(selected.value);

localStorage.setItem("voted", true);

window.location.href = "results.html";
});
