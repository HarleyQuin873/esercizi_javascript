// Questo è il file example.js

document.addEventListener("DOMContentLoaded", function() {
    // Questa funzione viene eseguita quando il DOM è completamente caricato

    // Trova il bottone tramite il suo ID
    const bottone = document.getElementById("cambiaTesto");

    // Aggiunge un listener per l'evento di click sul bottone
    bottone.addEventListener("click", function() {
        // Trova l'elemento con l'ID "esempio"
        const elemento = document.getElementById("esempio");
        // Cambia il testo dell'elemento
        elemento.innerText = "Il testo è stato cambiato!";
    });
});
