const db = require("../models");
const Libro = db.libro;

exports.create = async (req, res) => {
  try {
    const libro = await Libro.create(req.body);
    res.status(201).json(libro);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.findAll = async (_, res) => {
  const libros = await Libro.findAll();
  res.json(libros);
};

exports.findOne = async (req, res) => {
  const libro = await Libro.findByPk(req.params.id);
  libro ? res.json(libro) : res.status(404).json({ message: "Libro no encontrado" });
};

exports.update = async (req, res) => {
  const result = await Libro.update(req.body, { where: { id: req.params.id } });
  result[0] === 1
    ? res.json({ message: "Libro actualizado" })
    : res.status(404).json({ message: "No se pudo actualizar" });
};

exports.delete = async (req, res) => {
  const result = await Libro.destroy({ where: { id: req.params.id } });
  result === 1
    ? res.json({ message: "Libro eliminado" })
    : res.status(404).json({ message: "No se pudo eliminar" });
};