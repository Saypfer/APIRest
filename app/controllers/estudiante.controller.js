const db = require("../models");
const Estudiante = db.estudiante;
const Prestamo = db.prestamo;
const Libro = db.libro;

exports.create = async (req, res) => {
  try {
    const estudiante = await Estudiante.create(req.body);
    res.status(201).json(estudiante);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.findAll = async (_, res) => {
  const estudiantes = await Estudiante.findAll();
  res.json(estudiantes);
};

exports.findOne = async (req, res) => {
  const estudiante = await Estudiante.findByPk(req.params.id);
  estudiante ? res.json(estudiante) : res.status(404).json({ message: "Estudiante no encontrado" });
};

exports.update = async (req, res) => {
  const result = await Estudiante.update(req.body, { where: { id: req.params.id } });
  result[0] === 1
    ? res.json({ message: "Estudiante actualizado" })
    : res.status(404).json({ message: "No se pudo actualizar" });
};

exports.delete = async (req, res) => {
  const result = await Estudiante.destroy({ where: { id: req.params.id } });
  result === 1
    ? res.json({ message: "Estudiante eliminado" })
    : res.status(404).json({ message: "No se pudo eliminar" });
};

exports.prestamosPorEstudiante = async (req, res) => {
  const prestamos = await Prestamo.findAll({
    where: { estudianteId: req.params.id },
    include: db.libro,
  });
  res.json(prestamos);
};
