import express, { type Express, type Request, type Response } from 'express';
import { todo } from './routes/todo.js';
import cors from 'cors';

export function buildApp(): Express {
    const app: Express = express()
    app.use(express.json())
    app.use(cors())
    app.use()
    
    app.use('/api/todo/', todo)

    return app
}

