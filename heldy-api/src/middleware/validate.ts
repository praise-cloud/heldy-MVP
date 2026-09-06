import type { RequestHandler } from "express";
import type { ZodSchema } from "zod";

interface Schemas {
  body?: ZodSchema;
  params?: ZodSchema;
}

/** Parse + validate request parts; throws ZodError (→ 422) on failure. */
export function validate(schemas: Schemas): RequestHandler {
  return (req, _res, next) => {
    try {
      if (schemas.body) req.body = schemas.body.parse(req.body);
      if (schemas.params) Object.assign(req.params, schemas.params.parse(req.params));
      next();
    } catch (err) {
      next(err);
    }
  };
}