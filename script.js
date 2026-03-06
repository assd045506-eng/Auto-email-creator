function generate(){

let name = document.getElementById("name").value;

let random = Math.floor(Math.random()*10000);

let email = name + random + "@gmail.com";

let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#";

let password = "";

for(let i=0;i<10;i++){
password += chars.charAt(Math.floor(Math.random()*chars.length));
}

document.getElementById("email").innerHTML =
"Email: " + email;

document.getElementById("password").innerHTML =
"Password: " + password;

}
function saveData(){

let email = document.getElementById("email").innerText;
let password = document.getElementById("password").innerText;

let data = email + "\n" + password;

let blob = new Blob([data], {type:"text/plain"});

let link = document.createElement("a");

link.href = URL.createObjectURL(blob);

link.download = "gmail_list.txt";

link.click();

}