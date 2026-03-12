const bg = document.querySelector(".bg");

let x = 0;
let y = 0;

const speed = 0.5; // velocidade (aumenta para ficar mais rápido)
const tileSize = 2048;

function animate() {
    x -= speed;
    y -= speed;

    // impede números gigantes (mantém dentro do tamanho do tile)
    if (Math.abs(x) >= tileSize) x = 0;
    if (Math.abs(y) >= tileSize) y = 0;

    bg.style.backgroundPosition = `${x}px ${y}px`;

    requestAnimationFrame(animate);
}

animate();