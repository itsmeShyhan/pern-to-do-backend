import { Router } from "express";
import { pool } from "../db.js";
import { validateBody } from "../middleware/validate.js";
import { createTaskSchema } from "../schemas/task.js";

export const todo: Router = Router();



// const name = await pool.query('select $1::text as name', ['brianc'])

// Get all tasks
todo.get('/', async (req, res) => {
    const time = await pool.query('SELECT * FROM todo')
    // res.log.info("Getting all the properties")
    res.json(time.rows)
})

// Add a task
todo.post('/', validateBody(createTaskSchema), async (req, res) => {
    const {description, completed} = req.body;
    const time = await pool.query(`INSERT INTO todo (description, completed) VALUES ($1, $2) RETURNING *`, [description, completed || false])
    res.json(time.rows[0])
})

// Delete a task
todo.delete('/:id', async (req, res) => {
    const {id} = req.params;
    const time = await pool.query(`DELETE FROM todo WHERE todo_id=$1 RETURNING *`, [id])
    res.json(time.rows[0])
})



// Update a task
todo.put('/:id', async (req, res) => {
    const {id} = req.params;
    const {description, completed} = req.body;

    const time = await pool.query(`UPDATE todo SET description=$2, completed=$3 WHERE todo_id=$1 RETURNING *`, [id, description, completed])
    res.json(time.rows[0])
})


