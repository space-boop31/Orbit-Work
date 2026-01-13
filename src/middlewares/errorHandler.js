function errorHandler(err, req, res, next) {
  // If response has already been sent, delegate to default Express handler
  if (res.headersSent) {
    return next(err);
  }

  const status = err.status || 500;
  const message =
    err.message || "Something went wrong. Please try again or contact support.";

  if (process.env.NODE_ENV !== "production") {
    // Helpful debug output in development
    // eslint-disable-next-line no-console
    console.error(err);
  }

  res.status(status).json({
    message,
  });
}

module.exports = errorHandler;

