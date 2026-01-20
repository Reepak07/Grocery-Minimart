
function signup(){
localStorage.setItem("auth","yes");
alert("Signup successful. Please login.");
window.location.href="login.html";
}
function login(){
if(localStorage.getItem("auth")!=="yes"){
alert("Please sign up first");
window.location.href="signup.html";return;
}
localStorage.setItem("logged","yes");
window.location.href="shop.html";
}
