let screen = document.querySelector(".screen");
let button = document.querySelectorAll("button");
let del = document.querySelector(".delete");
let remove = document.querySelector(".del")
let equal = document.querySelector(".equal")

button.forEach((btn)=>{
    btn.addEventListener("click", ()=>{
        let value=btn.innerText;
        if(
            !btn.classList.contains("equal")&&
            !btn.classList.contains("del")&&
            !btn.classList.contains("delete")
        )
        {
            screen.innerText+=value;
        }
    })
})

del.addEventListener("click",()=>{
        screen.innerText="";
    })
remove.addEventListener("click",()=>{
    screen.innerText=screen.innerText.slice(0,-1);
})

equal.addEventListener("click",()=>{
    try{
        screen.innerText=eval(screen.innerText);
    }catch(e){
        screen.innerText="...ERROR..."
    }
})
