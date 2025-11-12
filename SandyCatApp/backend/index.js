const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// 🔗 Conexión a MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Conectado a MongoDB'))
  .catch(err => console.error('❌ Error al conectar:', err));

// 🧩 Esquema y modelo de usuario
const UsuarioSchema = new mongoose.Schema({
  nombre: String,
  correo: String
});

const Usuario = mongoose.model('Usuario', UsuarioSchema);

// 🧠 Rutas
// Ruta principal
app.get('/', (req, res) => {
  res.send('Servidor SandyCat funcionando 🐱');
});

// Ruta para agregar usuario
app.post('/api/usuarios', async (req, res) => {
  try {
    const nuevoUsuario = new Usuario(req.body);
    await nuevoUsuario.save();
    res.status(201).json({ mensaje: 'Usuario agregado con éxito 😺' });
  } catch (error) {
    console.error('❌ Error al guardar usuario:', error);
    res.status(500).json({ mensaje: 'Error al agregar usuario 😿' });
  }
});

// Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en el puerto ${PORT}`);
});
