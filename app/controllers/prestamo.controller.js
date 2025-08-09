const db = require("../models");
const Prestamo = db.prestamo;
const Libro = db.libro;

exports.asignarLibro = async (req, res) => {
  const { libroId, estudianteId } = req.body;
  const libro = await Libro.findByPk(libroId);
  if (!libro || !libro.disponible) {
    return res.status(400).json({ message: "Libro no disponible" });
  }
  const prestamo = await Prestamo.create({ libroId, estudianteId });
  await libro.update({ disponible: false });
  res.status(201).json(prestamo);
};

exports.marcarDevuelto = async (req, res) => {
  const prestamo = await Prestamo.findByPk(req.params.id);
  if (!prestamo) return res.status(404).json({ message: "Préstamo no encontrado" });
  prestamo.fechaDevolucion = new Date();
  await prestamo.save();
  const libro = await Libro.findByPk(prestamo.libroId);
  await libro.update({ disponible: true });
  res.json({ message: "Libro devuelto correctamente" });
};
