import { useEffect, useState } from "react";

function App() {
  // Usuarios
  const [usuarios, setUsuarios] = useState([]);
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");

  // Productos
  const [productos, setProductos] = useState([]);
  const [pNombre, setPNombre] = useState("");
  const [pPrecio, setPPrecio] = useState("");
  const [pDesc, setPDesc] = useState("");

  // Cargar datos
  useEffect(() => {
    fetch("http://localhost:3000/api/usuarios")
      .then(res => res.json())
      .then(setUsuarios);

    fetch("http://localhost:3000/api/productos")
      .then(res => res.json())
      .then(setProductos);
  }, []);

  // Crear usuario
  const crearUsuario = (e) => {
    e.preventDefault();
    fetch("http://localhost:3000/api/usuarios", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, correo })
    })
      .then(res => res.json())
      .then(data => setUsuarios([...usuarios, data]));
  };

  // Crear producto
  const crearProducto = (e) => {
    e.preventDefault();
    fetch("http://localhost:3000/api/productos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nombre: pNombre,
        precio: pPrecio,
        descripcion: pDesc
      })
    })
      .then(res => res.json())
      .then(data => setProductos([...productos, data]));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Aplicación Web | Usuarios y Productos</h1>

      {/* Módulo de Usuarios */}
      <h2>Usuarios</h2>
      <form onSubmit={crearUsuario}>
        <input placeholder="Nombre" onChange={e => setNombre(e.target.value)} />
        <input placeholder="Correo" onChange={e => setCorreo(e.target.value)} />
        <button>Crear Usuario</button>
      </form>

      <ul>
        {usuarios.map(u => (
          <li key={u._id}>{u.nombre} – {u.correo}</li>
        ))}
      </ul>

      <hr />

      {/* Módulo de Productos */}
      <h2>Productos</h2>
      <form onSubmit={crearProducto}>
        <input placeholder="Nombre" onChange={e => setPNombre(e.target.value)} />
        <input placeholder="Precio" onChange={e => setPPrecio(e.target.value)} />
        <input placeholder="Descripción" onChange={e => setPDesc(e.target.value)} />
        <button>Crear Producto</button>
      </form>

      <ul>
        {productos.map(p => (
          <li key={p._id}>{p.nombre} – ${p.precio} – {p.descripcion}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;
