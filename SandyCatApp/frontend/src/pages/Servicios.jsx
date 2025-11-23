import React, { useEffect, useState } from "react";

function Servicios() {
  const [servicios, setServicios] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/api/servicios")
      .then((res) => res.json())
      .then((data) => setServicios(data))
      .catch((err) => console.error("Error:", err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Servicios Disponibles</h1>

      {servicios.length === 0 ? (
        <p>No hay servicios registrados aún.</p>
      ) : (
        <ul>
          {servicios.map((srv) => (
            <li key={srv._id}>
              <strong>{srv.nombre}</strong> — {srv.descripcion} — $
              {srv.precio}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Servicios;
