let pageUrl = window.location.href.split("/").pop().replace(".html", "");
console.log(pageUrl);
if(pageUrl==="login"){
function loginHandler(event){
    event.preventDefault();
    let formData = new FormData(event.target);
    let username = formData.get("username");
    let password = formData.get("password");
    console.log(password);
    fetch("/login",{
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
    }).then(r => r.json())
    .then(d => console.log(d))
}}