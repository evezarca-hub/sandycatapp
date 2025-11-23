const express = require("express");
const router = express.Router();
const Producto = require("../models/Producto");

// Obtener todos
router.get("/", async (req, res) => {
  const productos = await Producto.find();
  res.json(productos);
});

// Crear
router.post("/", async (req, res) => {
  const nuevo = new Producto(req.body);
  await nuevo.save();
  res.json(nuevo);
});

// Editar
router.put("/:id", async (req, res) => {
  const actualizado = await Producto.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(actualizado);
});

// Eliminar
router.delete("/:id", async (req, res) => {
  await Producto.findByIdAndDelete(req.params.id);
  res.json({ mensaje: "Producto eliminado" });
});

module.exports = router;
