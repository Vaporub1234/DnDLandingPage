const botonDados = document.getElementById('btn-dados');

botonDados.addEventListener('click', () => {
    // Genera un número entre 1 y 20
    const resultado = Math.floor(Math.random() * 20) + 1;
    
    // Cambia el texto del botón o muestra un mensaje épico
    botonDados.textContent = `¡Sacaste un ${resultado}!`;
    
    if(resultado === 20) {
        alert("¡CRÍTICO! El dragón tiembla ante ti.");
    }
});