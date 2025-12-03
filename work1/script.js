
let newBtn = document.createElement("button");
newBtn.innerText="click me";
newBtn.style.color="white";
newBtn.style.backgroundColor="red";
newBtn.style.fontSize="20px";

let body = document.querySelector("body");
console.log(body);


body.prepend(newBtn);


let para = document.querySelector(".content");
para.classList.add("newClass");


para.classList.remove("content");