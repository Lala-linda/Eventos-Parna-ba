const lista = document.getElementById("lista");
const inputNome = document.getElementById("name");

let eventos = [];

// Buscar eventos da API
fetch("http://127.0.0.1:5000/eventos")
    .then(res => res.json())
    .then(dados => {
        eventos = dados;
        mostrarEventos(eventos);
    })
    .catch(err => {
        lista.innerHTML = "Erro ao carregar eventos";
        console.error(err);
    });

// Mostrar eventos
function mostrarEventos(eventosFiltrados) {
    lista.innerHTML = "";

    eventosFiltrados.forEach(evento => {
        const div = document.createElement("div");
        div.innerHTML = `
            <h3>${evento.nome}</h3>
            <p> ${evento.data}</p>
            <p> ${evento.estilo}</p>
            <p> ${evento.horario}</p>
            <hr>
        `;
        lista.appendChild(div);
    });
}

// Filtro por nome
inputNome.addEventListener("input", () => {
    const texto = inputNome.value.toLowerCase();
    const filtrados = eventos.filter(e =>
        e.nome.toLowerCase().includes(texto)
    );
    mostrarEventos(filtrados);
});
