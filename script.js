/* BINTANG */
const stars = document.getElementById("stars");
for(let i=0;i<150;i++){
  const s=document.createElement("span");
  s.style.left=Math.random()*100+"%";
  s.style.top=Math.random()*100+"%";
  s.style.animationDelay=Math.random()*2+"s";
  stars.appendChild(s);
}

/* ACCORDION */
document.querySelectorAll(".accordion-header").forEach(h=>{
  h.onclick=()=>{
    const p=h.parentElement;
    document.querySelectorAll(".accordion").forEach(a=>{
      if(a!==p)a.classList.remove("active");
    });
    p.classList.toggle("active");
  };
});

/* MUSIC */
const box = document.getElementById("musicBox");
const music = document.getElementById("music");

let playing = false;

box.addEventListener("click", () => {
  if (!playing) {
    music.play().then(() => {
      box.textContent = "Stop music";
    }).catch(err => {
      console.log("Gagal play:", err);
    });
  } else {
    music.pause();
    music.currentTime = 0;
    box.textContent = "Play music";
  }
  playing = !playing;
});
    
/* SPACESHIP AREA POJOK KIRI */
const ship=document.getElementById("spaceship");
let x=6,y=10,dx=0.02,dy=0.015;

function moveShip(){
  x+=dx;y+=dy;
  if(x>12||x<3)dx*=-1;
  if(y>18||y<5)dy*=-1;
  ship.style.left=x+"%";
  ship.style.bottom=y+"%";
  requestAnimationFrame(moveShip);
}
moveShip();

/* METEOR */
const layer=document.getElementById("meteor-layer");

function createMeteor(big=false){
  const m=document.createElement("img");
  m.src="meteor.png";
  m.style.position="absolute";
  m.style.width=big?"140px":"70px";
  layer.appendChild(m);

  let startX=window.innerWidth+100;
  let startY=-100;
  let targetX=-200;
  let targetY=window.innerHeight+200;

  if(big){
    const r=ship.getBoundingClientRect();
    targetX=r.left+r.width/2;
    targetY=r.top+r.height/2;
  }

  const dur=big?5000:10000;
  const st=Date.now();

  function anim(){
    let t=(Date.now()-st)/dur;
    if(t>=1){m.remove();return;}
    m.style.left=startX+(targetX-startX)*t+"px";
    m.style.top=startY+(targetY-startY)*t+"px";
    requestAnimationFrame(anim);
  }
  anim();

  if(big){
    setTimeout(()=>{
      ship.classList.add("spin");
      setTimeout(()=>ship.classList.remove("spin"),2000);
    },dur-200);
  }
}

/* START */
setTimeout(()=>{
  setInterval(()=>createMeteor(false),5000);
  setInterval(()=>createMeteor(true),20000);
},5000);