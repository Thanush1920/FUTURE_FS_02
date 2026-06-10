document.getElementById("leadForm")
.addEventListener("submit", async(e)=>{

e.preventDefault();

const data = {
name:name.value,
email:email.value,
source:source.value
};

await fetch("/lead",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(data)
});

alert("Lead Added");
});