const btnSi = document.getElementById('btn-si');
const btnNo = document.getElementById('btn-no');
const buttonsGroup = document.getElementById('buttons-group');
const celebracion = document.getElementById('celebracion');
const pregunta = document.getElementById('pregunta');
const emojiDisplay = document.getElementById('emoji-display');

// Función única para mover el botón
function moverBotonNo() {
    // Calculamos límites para que el botón no se salga de la pantalla visible
    const padding = 20;
    const x = Math.random() * (window.innerWidth - btnNo.offsetWidth - padding);
    const y = Math.random() * (window.innerHeight - btnNo.offsetHeight - padding);
    
    btnNo.style.position = 'fixed'; // 'fixed' funciona mejor en móviles para evitar scroll
    btnNo.style.left = `${x}px`;
    btnNo.style.top = `${y}px`;
}

// Escapar al pasar el mouse (PC)
btnNo.addEventListener('mouseover', moverBotonNo);

// Escapar al tocar (Celular)
btnNo.addEventListener('touchstart', (e) => {
    e.preventDefault(); // Evita que el toque active el clic accidentalmente
    moverBotonNo();
});

// Evento al aceptar (Clic en SÍ)
btnSi.addEventListener('click', () => {
    buttonsGroup.classList.add('hidden');
    pregunta.classList.add('hidden');
    emojiDisplay.classList.add('hidden');
    celebracion.classList.remove('hidden');
    
    document.body.style.background = 'linear-gradient(135deg, #ff4d6d 0%, #ff758f 100%)';
    
    lanzarConfeti();
});

// ... (Función lanzarConfeti igual que la anterior) ...

function lanzarConfeti() {
    for (let i = 0; i < 60; i++) {
        const confeti = document.createElement('div');
        confeti.classList.add('confeti');
        
        // Propiedades aleatorias para cada trozo de confeti
        const size = Math.random() * 10 + 5 + 'px';
        confeti.style.width = size;
        confeti.style.height = size;
        confeti.style.backgroundColor = ['#ffffff', '#ffd700', '#ffc0cb', '#ff4d6d'][Math.floor(Math.random() * 4)];
        
        confeti.style.left = Math.random() * 100 + 'vw';
        confeti.style.top = '-20px';
        confeti.style.opacity = Math.random();

        document.body.appendChild(confeti);

        // Animación de caída
        confeti.animate([
            { transform: 'translateY(0) rotate(0deg)' },
            { transform: `translateY(110vh) rotate(${Math.random() * 720}deg)` }
        ], {
            duration: Math.random() * 3000 + 2000,
            iterations: Infinity
        });
    }
}