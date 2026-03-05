const container=document.getElementById("romantic-animation");

function startRomanticAnimation(){

setInterval(createHeart,1200);
setInterval(createRose,2500);

}



function createHeart(){

let heart=document.createElement("div");

heart.innerHTML="❤";

heart.style.position="absolute";

heart.style.left=Math.random()*100+"vw";

heart.style.bottom="-20px";

heart.style.fontSize="24px";

heart.style.color="#ff2e63";

heart.style.transition="transform 8s linear, opacity 8s";

container.appendChild(heart);

setTimeout(()=>{

heart.style.transform="translateY(-110vh) translateX(30px)";
heart.style.opacity="0";

},100);

setTimeout(()=>heart.remove(),8000);

}



function createRose(){

let rose=document.createElement("div");

rose.innerHTML="🌹";

rose.style.position="absolute";

rose.style.left=Math.random()*100+"vw";

rose.style.bottom="-20px";

rose.style.fontSize="26px";

rose.style.transition="transform 10s linear, opacity 10s";

container.appendChild(rose);

setTimeout(()=>{

rose.style.transform="translateY(-110vh) rotate(360deg)";
rose.style.opacity="0";

},100);

setTimeout(()=>rose.remove(),10000);

}
