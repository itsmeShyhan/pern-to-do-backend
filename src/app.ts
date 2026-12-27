import express, { type Express, type Request, type Response } from 'express';
import { todo } from './routes/todo.js';
import cors from 'cors';

const app: Express = express();
const port = 3000;

export function buildApp(): Express {
    const app: Express = express()
    app.use(express.json())
    app.use(cors())
    
    app.use('/api/todo/', todo)

    return app
}

