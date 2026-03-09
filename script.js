/* HEART PARTICLE INTRO */

const canvas = document.getElementById("heartCanvas")
const ctx = canvas.getContext("2d")

canvas.width = window.innerWidth
canvas.height = window.innerHeight

let particles=[]

function heartShape(t){

return{
x:16*Math.pow(Math.sin(t),3),
y:-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))
}

}

for(let i=0;i<300;i++){

let t=Math.random()*Math.PI*2
let pos=heartShape(t)

particles.push({
x:canvas.width/2+pos.x*15,
y:canvas.height/2+pos.y*15,
size:2+Math.random()*3
})

}

function drawHeart(){

ctx.clearRect(0,0,canvas.width,canvas.height)

particles.forEach(p=>{
ctx.beginPath()
ctx.arc(p.x,p.y,p.size,0,Math.PI*2)
ctx.fillStyle="pink"
ctx.fill()
})

requestAnimationFrame(drawHeart)

}

drawHeart()

/* ENTER SITE */

canvas.onclick=()=>{

document.getElementById("face1").style.display="none"
document.getElementById("main").style.display="flex"

typeText(messages[0])
fallHearts()

}

/* BOOK SYSTEM */

const pages=document.querySelectorAll(".page")
const letter=document.getElementById("letter")

let index=0

const messages=[
"You are the most beautiful chapter of my life.",
"Every moment with you feels magical.",
"Your smile is my favorite view.",
"And this little book is my love for you."
]

function nextPage(){

index++

if(index < pages.length){

pages.forEach(p=>p.classList.remove("active"))
pages[index].classList.add("active")

typeText(messages[index])

}else{

document.getElementById("main").style.display="none"
document.getElementById("ending").style.display="flex"

}

}

document.getElementById("book").onclick=nextPage

/* SWIPE SUPPORT */

let startX=0

document.addEventListener("touchstart",e=>{
startX=e.touches[0].clientX
})

document.addEventListener("touchend",e=>{

let endX=e.changedTouches[0].clientX

if(startX-endX>50){
nextPage()
}

})

/* TYPING LETTER */

function typeText(text){

letter.innerHTML=""

let i=0

let typing=setInterval(()=>{

letter.innerHTML+=text.charAt(i)
i++

if(i>=text.length){
clearInterval(typing)
}

},40)

}

/* FALLING HEARTS */

function fallHearts(){

setInterval(()=>{

let heart=document.createElement("div")
heart.className="fall"
heart.innerHTML="❤"

heart.style.left=Math.random()*100+"vw"
heart.style.color=`rgb(${Math.random()*255},${Math.random()*255},${Math.random()*255})`
heart.style.animationDuration=3+Math.random()*4+"s"

document.body.appendChild(heart)

setTimeout(()=>heart.remove(),7000)

},300)

}