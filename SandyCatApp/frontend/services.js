const API_URL = "http://localhost:3000/api";

// Usuarios
async function getUsuarios() {
    return fetch(`${API_URL}/usuarios`).then(r => r.json());
}

async function crearUsuario(data) {
    return fetch(`${API_URL}/usuarios`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    });
}

async function eliminarUsuario(id) {
    return fetch(`${API_URL}/usuarios/${id}`, { method: "DELETE" });
}

// Servicios (tus rutas nuevas)
async function getServicios() {
    return fetch(`${API_URL}/servicios`).then(r => r.json());
}

async function crearServicio(data) {
    return fetch(`${API_URL}/servicios`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    });
}

async function eliminarServicio(id) {
    return fetch(`${API_URL}/servicios/${id}`, { method: "DELETE" });
}
