const form = document.getElementById('userForm');

form.addEventListener('submit', async (event) => {
  event.preventDefault(); // evita que se recargue la página

  const nombre = document.getElementById('nombre').value.trim();
  const correo = document.getElementById('email').value.trim();

  if (!nombre || !correo) {
    alert("Por favor completa ambos campos");
    return;
  }

  try {
    const response = await fetch('http://localhost:3000/api/usuarios', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nombre, correo }),
    });

    if (response.ok) {
      alert('Usuario agregado con éxito 😺');
      form.reset(); // limpia los campos
    } else {
      alert('Error al agregar usuario 😿');
    }
  } catch (error) {
    alert('No se pudo conectar con el servidor');
    console.error(error);
  }
});
