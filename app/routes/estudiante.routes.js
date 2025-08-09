module.exports = app => {
  const controller = require("../controllers/estudiante.controller");
  const router = require("express").Router();

  router.post("/", controller.create);
  router.get("/", controller.findAll);
  router.get("/:id", controller.findOne);
  router.put("/:id", controller.update);
  router.delete("/:id", controller.delete);
  router.get("/:id/prestamos", controller.prestamosPorEstudiante);

  app.use("/estudiantes", router);
};