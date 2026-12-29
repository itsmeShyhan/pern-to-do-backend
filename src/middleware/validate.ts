import type { RequestHandler } from "express";
import type { ZodType } from "zod";

export function validateBody<S extends ZodType>(schema: S): RequestHandler{
    return (req, _res, next) => {
        req.body = schema.parse(req.body)
        next()
    }
}