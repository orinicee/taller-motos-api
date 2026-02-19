const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Errores de validación de Sequelize
  if (err.name === 'SequelizeValidationError') {
    const errors = err.errors.map(e => ({
      field: e.path,
      message: e.message
    }));
    return res.status(400).json({
      error: 'Error de validación',
      details: errors
    });
  }

  // Errores de restricción única
  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({
      error: 'Violación de restricción única',
      message: err.errors[0]?.message || 'El registro ya existe'
    });
  }

  // Errores de foreign key
  if (err.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(400).json({
      error: 'Error de referencia',
      message: 'No se puede realizar la operación debido a una referencia inválida'
    });
  }

  // Errores de base de datos
  if (err.name === 'SequelizeDatabaseError') {
    return res.status(500).json({
      error: 'Error de base de datos',
      message: 'Ocurrió un error al procesar la solicitud'
    });
  }

  // Error genérico
  res.status(err.status || 500).json({
    error: err.message || 'Error interno del servidor'
  });
};

module.exports = errorHandler;
