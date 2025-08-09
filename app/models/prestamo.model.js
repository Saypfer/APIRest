module.exports = (sequelize, Sequelize) => {
  const Prestamo = sequelize.define("prestamo", {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    libroId: {
      type: Sequelize.INTEGER,
      references: {
        model: 'libros',
        key: 'id'
      }
    },
    estudianteId: {
      type: Sequelize.INTEGER,
      references: {
        model: 'estudiantes',
        key: 'id'
      }
    },
    fechaPrestamo: {
      type: Sequelize.DATE
    },
    fechaDevolucion: {
      type: Sequelize.DATE,
      allowNull: true
    }
  });

  return Prestamo;
};
