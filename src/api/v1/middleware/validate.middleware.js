export const validate = (schema, campoAValidar) => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[campoAValidar], { abortEarly: false });
    if (error) {
      error.status = 400;
      return next(error);
    }
    req[campoAValidar] = value;
    return next();
  };
};