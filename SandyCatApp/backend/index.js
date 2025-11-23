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
app.get('/', (req, res) => {
  res.send('Servidor SandyCat funcionando 🐱');
});

// CRUD Usuarios
app.post('/api/usuarios', async (req, res) => {
  try {
    const nuevoUsuario = new Usuario(req.body);
    await nuevoUsuario.save();
    res.status(201).json({ mensaje: 'Usuario agregado con éxito 😺' });
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al agregar usuario 😿' });
  }
});

app.get('/api/usuarios', async (req, res) => {
  try {
    const usuarios = await Usuario.find();
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ mensaje: 'Error al obtener usuarios 😿' });
  }
});

app.delete('/api/usuarios/:id', async (req, res) => {
  try {
    await Usuario.findByIdAndDelete(req.params.id);
    res.json({ mensaje: "Usuario eliminado 😺" });
  } catch (error) {
    res.status(500).json({ mensaje: "Error al eliminar usuario 😿" });
  }
});

// 🆕 Rutas de servicios
const serviciosRoutes = require('./routes/servicios');
app.use('/api/servicios', serviciosRoutes);

// 🆕 Rutas de productos
const productosRoutes = require('./routes/productos');
app.use('/api/productos', productosRoutes);

// 🚀 Iniciar servidor
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en el puerto ${PORT}`);
});
