import mongoose from "mongoose";

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function validateObjectId(req, res, next) {
  if (!mongoose.isObjectIdOrHexString(req.params.id)) {
    throw new HttpError(400, "Invalid complaint ID");
  }
  next();
}

export function requireDatabase(req, res, next) {
  if (mongoose.connection.readyState !== mongoose.ConnectionStates.connected) {
    throw new HttpError(503, "Database is unavailable. Please try again shortly.");
  }
  next();
}

export function notFound(req, res) {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.path}` });
}

// Express recognises error handlers by their four parameters.
export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  if (err instanceof mongoose.Error.ValidationError) {
    const errors = {};
    for (const [field, detail] of Object.entries(err.errors)) {
      errors[field] = detail.name === "CastError" ? `${field} must be text` : detail.message;
    }
    return res.status(400).json({ success: false, message: "Validation failed", errors });
  }

  // Thrown by update queries when a value cannot be converted to the field's type.
  if (err instanceof mongoose.Error.CastError) {
    const errors = { [err.path]: `${err.path} must be text` };
    return res.status(400).json({ success: false, message: "Validation failed", errors });
  }

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ success: false, message: "Request body is not valid JSON" });
  }

  const status = err.status || 500;
  if (status >= 500) console.error(err);
  res.status(status).json({
    success: false,
    message: status === 500 ? "Internal server error" : err.message,
  });
}
