let heading = document.getElementById('heading');

let headings = document.getElementsByClassName("democlass");
console.dir(headings);
console.log(headings);

let para = document.getElementsByTagName("p");
console.log(para);

let element = document.querySelector("p");
console.log(element);


let elements = document.querySelectorAll("p");
console.log(elements); //querySelector diye tagName access

let myclass = document.querySelector(".democlass");
console.log(myclass); //querySelector diye class access

let myid = document.querySelector("#heading");
console.log(myid); //querySelector diye id access

let temp = document.querySelector("body");
console.log(temp.children); //children node er collections

heading.innerText="new heading"

let divs = document.querySelectorAll(".box");
console.log(divs);

console.log(divs[0]);
let i = 1;
for(div of divs){
    console.log(div);
    div.innerText="new box" + i++;
    
}