const boton = document.getElementById('enviar');
const texto = document.getElementById('textoOculto');
const texto2 = document.getElementById('texto');

const ele1 = document.querySelector('.ele1');
const ele2 = document.querySelector('.ele2');
const ele3 = document.querySelector('.ele3');
const enviar = document.getElementById('enviar');

boton.addEventListener('click', (event) => {
    event.preventDefault(); // 🚫 evita que se recargue la página
    
    console.log("Formulario bloqueado");
});

// Hover botón
boton.addEventListener('mouseenter', () => {
    texto.style.display = 'inline';
});

boton.addEventListener('mouseleave', () => {
    texto.style.display = 'none';
});

// Input
texto2.addEventListener("keydown", (event) => {
    console.log("keydown:", event.key);
});

// Click en lista (ejemplo)
ele1.addEventListener('click', () => {
    texto.textContent = "Click en elemento 1";
    texto.style.display = 'inline';
});

ele2.addEventListener('click', () => {
    texto.textContent = "Click en elemento 2";
    texto.style.display = 'inline';
});

ele3.addEventListener('click', () => {
    texto.textContent = "Click en elemento 3";
    texto.style.display = 'inline';
});