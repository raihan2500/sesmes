let mode = document.querySelector("#mode");

let dark = true;
let func = ()=>{
    if(dark){
        document.querySelector("body").style.backgroundColor="black";
        document.querySelector("body").style.color ="white";
    }else{
        document.querySelector("body").style.backgroundColor="white";
        document.querySelector("body").style.color ="black";
    }
    console.log(dark);
    dark = !dark;
};

mode.addEventListener("click", func);


let list = document.querySelector("#myList");
let add = document.querySelector("#addLI");
let remove = document.querySelector("#removeLastLI");

let cnt = 1;
add.addEventListener("click", ()=>{
    const li = document.createElement("li");
    li.innerText="New item " + cnt++;
    list.append(li);
});


remove.addEventListener("click", ()=>{
    if(list.lastElementChild){
        list.removeChild(list.lastElementChild);
        cnt--;
    }
});


let input = document.querySelector("#textInput");
let output = document.querySelector("#output");
let display = document.querySelector("#display");

display.addEventListener("click", ()=>{
    if(input.value){
        output.innerText=input.value;
    }else{
        output.innerText="Empty";
    }
    setTimeout(() => {
        output.innerText="";
    }, 1000);
});
