const warning = document.getElementById("warningText");
const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const heartContainer = document.getElementById("heartContainer");
const main = document.getElementById("main");
const playArea = document.getElementById("playArea");

function flee(mouseX, mouseY){
  const rect = noBtn.getBoundingClientRect();
  const btnX = rect.left + rect.width/2;
  const btnY = rect.top + rect.height/2;

  const dist = Math.hypot(mouseX-btnX, mouseY-btnY);

  // Maus kommt nah → Button flieht + Text erscheint
  if(dist < 140){
    warning.style.opacity = 1;

    const area = playArea.getBoundingClientRect();
    const maxLeft = area.width - rect.width;
    const maxTop = area.height - rect.height;

    noBtn.style.left = Math.random()*maxLeft + "px";
    noBtn.style.top  = Math.random()*maxTop + "px";
  }

  // Maus weg → Text verschwindet wieder
  else{
    warning.style.opacity = 0;
  }
}

document.addEventListener("mousemove", e=>flee(e.clientX,e.clientY));

yesBtn.addEventListener("click",()=>{
  main.style.display="none";
  heartContainer.style.display="block";

  setTimeout(()=>{
    window.location.href="page1.html";
  },5000);
});
