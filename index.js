// Digital clock function
function digitalclock() {
  const now = new Date();
  const hours = now.getHours().toString().padStart(2,'0');
  const minutes = now.getMinutes().toString().padStart(2,'0');
  const seconds = now.getSeconds().toString().padStart(2,'0');

  document.getElementById("time").innerHTML = `${hours}:${minutes}:${seconds}`;
}

// Update clock every second
setInterval(digitalclock, 1000);
digitalclock();

// Generate blue raindrops
const rainContainer = document.querySelector('.rain');

function createDrop() {
  const drop = document.createElement('div');
  drop.classList.add('drop');

  drop.style.left = Math.random() * 100 + '%';           // random horizontal position
  drop.style.animationDuration = 0.5 + Math.random() * 1.5 + 's'; // random speed
  drop.style.height = 10 + Math.random() * 20 + 'px';   // random droplet height

  rainContainer.appendChild(drop);

  setTimeout(() => { drop.remove(); }, 3000);           // remove after falling
}

// Continuously generate drops
setInterval(createDrop, 50);

