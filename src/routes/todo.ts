import { Router } from "express";

export const todo: Router = Router();

todo.get('/', (req, res) => {
    res.json({
        status: "ok"
    })
})

