const validateRol = (...roles) => {
  return (req, res, next) => {
    const { user } = req;
    const rolUsuario = user.role;

    if (rolUsuario && roles.includes(rolUsuario)) {
      return next();
    }

    const error = new Error('No tiene roles suficientes');
    error.status = 403;
    return next(error);
  };
};

export default validateRol;