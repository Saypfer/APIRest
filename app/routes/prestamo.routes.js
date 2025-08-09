module.exports = app => {
  const controller = require("../controllers/prestamo.controller");
  const router = require("express").Router();

  router.post("/", controller.asignarLibro);
  router.put("/:id", controller.marcarDevuelto);

  app.use("/prestamos", router);
};