// let div = document.querySelector("div");
// console.log(div);

// let id = div.getAttribute("id");
// console.log(id);

// div.setAttribute("id", "myid");

// console.log(div.getAttribute("id"));

// div.style.backgroundColor="red";

let btn = document.createElement("button");
btn.innerText = "click me";
console.log(btn);


//To add element
let div = document.querySelector("#list");

let before = document.createElement("button");
let after = document.createElement("button");

before.innerText="before";
after.innerText="after";

div.append(after);
div.prepend(before);

let heading = document.createElement("h1");
heading.innerHTML="<i>This is a heading added by JS</i>"
console.log(heading);

document.querySelector("body").prepend(heading);

heading.remove(); //to remove element