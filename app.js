// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
//Número 1: Crear array para guardar los nombres de amigos. 

// Lista para guardar los nombres
let listaDeAmigos = [];

// Función para agregar amigo
function agregarAmigo() {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim();

    if (nombre === "") {
        alert("Por favor, escribe un nombre válido.");
        return;
    }

    listaDeAmigos.push(nombre);
    input.value = "";
    actualizarLista();
}

// Función para actualizar la lista de amigos en pantalla
function actualizarLista() {
    const ul = document.getElementById("listaAmigos");
    ul.innerHTML = ""; // Limpiamos la lista antes de agregar nuevos

    for (let i = 0; i < listaDeAmigos.length; i++) {
        const li = document.createElement("li");
        li.textContent = listaDeAmigos[i];
        ul.appendChild(li);
    }
}

// Función para sortear un amigo secreto
function sortearAmigo() {
    const resultado = document.getElementById("resultado");

    if (listaDeAmigos.length === 0) {
        alert("No hay nombres en la lista. Agrega al menos uno.");
        return;
    }

    const indiceAleatorio = Math.floor(Math.random() * listaDeAmigos.length);
    const amigoSorteado = listaDeAmigos[indiceAleatorio];

    resultado.innerHTML = ""; // Limpiamos resultados anteriores

    const li = document.createElement("li");
    li.textContent = `🎉 El amigo secreto es: ${amigoSorteado}`;
    resultado.appendChild(li);
}

// Detectar cuando se presiona Enter en el campo de texto
document.getElementById("amigo").addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        event.preventDefault(); // Evita que se recargue la página
        agregarAmigo(); // Llama la función como si se presionara el botón
    }
});
