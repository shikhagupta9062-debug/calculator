let btn = document.querySelectorAll("button")
let ans = document.getElementById("answer")
let clear = document.getElementById("clear")
// console.log(btn)

btn.forEach((button)=>{
    button.addEventListener("click",()=>{
        let ansvalue = button.innerText
        console.log(ansvalue)

        if(ansvalue === "C"){
            clearans()
        }
        else if(ansvalue === "="){
            finalans()
        }
        else if(ansvalue === "clr"){
            cut()
        }
        else{
            concat(ansvalue)
        }
    })
})

function clearans(){
    ans.value = " "
}

function finalans(){
    ans.value = eval(ans.value)
}

function cut(){
    ans.value = ans.value.slice(0,-1)
}

function concat(ansvalue){
   ans.value = ans.value + ansvalue
}
