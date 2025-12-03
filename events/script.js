let btn = document.querySelector("#demo");
let a = 50;
btn.onclick =()=>{
    console.log("button was clicked");
    console.log(a++);
}

let div = document.querySelector("div");
div.onmouseover = () =>{
    for(let i = 0; i < 10; i++){
        // console.log(Math.random());
    }
}

let btn1 = document.querySelector("#eventlisten");

btn1.addEventListener("click", ()=>{
    console.log("button was clicked");
});

btn1.addEventListener("click", ()=>{
    console.log("button was clicked2");
});

const evnt3 = ()=>{
    console.log("button was clicked3");
}

btn1.addEventListener("click", evnt3);

btn1.removeEventListener("click", evnt3);


let mode = document.querySelector("#mode");

let curmode = true;
mode.addEventListener("click", ()=>{
    if(curmode == 1){
        document.querySelector("body").style.backgroundColor="black";
    }else{
        document.querySelector("body").style.backgroundColor="white";
    }
    console.log(curmode);
    curmode = !curmode;
});