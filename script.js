// Loader

window.addEventListener("load",()=>{

document.getElementById("loader").style.display="none";

});


// Contact Form

let form=document.getElementById("form");
let success=document.getElementById("success");

form.addEventListener("submit",function(e){

e.preventDefault();

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let msg=document.getElementById("msg").value;

if(name==""||email==""){
alert("Please fill all fields");
return;
}

success.innerText="Thank you! Your message has been sent successfully.";

form.reset();

});