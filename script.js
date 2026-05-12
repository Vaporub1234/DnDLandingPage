const botonDados = document.getElementById('btn-dados');

botonDados.addEventListener('click', () => {
    const resultado = Math.floor(Math.random() * 20) + 1;
    
    botonDados.textContent = `¡Sacaste un ${resultado}!`;
    
    if(resultado === 20) {
        alert("¡CRÍTICO! El dragón tiembla ante ti.");
    }
});