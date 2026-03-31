const player = document.getElementById('player');
const barraV = document.getElementById('vida-atual');

let posX = 100;
let posY = 0; 
let velY = 0;
let vida = 100;
let pulos = 0;
const gravidade = 1.0;

function loop() {
    // Gravidade básica
    velY += gravidade;
    posY -= velY;

    // Chão básico
    if (posY < 0) {
        posY = 0;
        velY = 0;
        pulos = 0;
    }

    // APLICAR MOVIMENTO
    player.style.left = posX + "px";
    player.style.transform = `translateY(${-posY}px)`;

    // CÂMERA (Seguindo o personagem)
    window.scrollTo(posX - (window.innerWidth / 2) + 60, 0);

    // --- LÓGICA DE ARMADILHA ---
    // Se o personagem cair num buraco (Ex: posY ficar negativo por não ter chão)
    // Ou se ele tocar numa coordenada X específica onde tem espinhos/lava
    
    // Exemplo: Entre X 900 e 1100 tem uma armadilha
    if (posX > 900 && posX < 1100 && posY < 10) {
        morrer();
    }

    requestAnimationFrame(loop);
}

function morrer() {
    vida = 0;
    barraV.style.width = "0%";
    alert("Caiu na armadilha! Voltando ao início...");
    
    // Reseta tudo
    posX = 100;
    posY = 0;
    vida = 100;
    barraV.style.width = "100%";
}

// Comandos de Botão (Mobile e Mouse)
document.getElementById('btn-dir').onclick = () => { posX += 40; };
document.getElementById('btn-esq').onclick = () => { if(posX > 0) posX -= 40; };
document.getElementById('btn-pulo').onclick = () => {
    if(pulos < 2) { // Pulo Duplo
        velY = -18;
        pulos++;
    }
};
document.getElementById('btn-atq').onclick = () => {
    player.style.filter = "brightness(2) contrast(1.5)";
    setTimeout(() => player.style.filter = "none", 150);
};
document.getElementById('btn-subir').onclick = () => { posY += 60; };

// Comandos de Teclado (PC)
window.onkeydown = (e) => {
    if (e.code === 'ArrowRight' || e.code === 'KeyD') posX += 20;
    if (e.code === 'ArrowLeft' || e.code === 'KeyA') if(posX > 0) posX -= 20;
    if (e.code === 'Space' || e.code === 'ArrowUp') {
        if(pulos < 2) { velY = -18; pulos++; }
    }
};

loop();
