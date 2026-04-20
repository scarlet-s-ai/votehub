const results = JSON.parse(localStorage.getItem("votes")) || {};

const container = document.getElementById("results");

for(let name in results){
    container.innerHTML += "<p>" + name + " : " + results[name] + " votes</p>";
}