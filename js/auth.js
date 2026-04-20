document.getElementById("loginForm").addEventListener("submit", function(e){
e.preventDefault();

let email = document.getElementById("email").value;

localStorage.setItem("userEmail", email);

window.location.href = "vote.html";
});
