import express, { type Express, type Request, type Response } from 'express';
import { todo } from './routes/todo.js';
import cors from 'cors';
import { logger } from './lib/logger.js';
import {pinoHttp} from 'pino-http';

export function buildApp(): Express {
    const app: Express = express()
    app.use(
        pinoHttp(
            {
        logger,
        customLogLevel: (req, res, err) => {
            if (res.statusCode >= 400 && res.statusCode < 500) {
                return 'warn'

            } else if (res.statusCode >= 500 || err) {
                return 'error'

            } else if (res.statusCode >= 300 && res.statusCode < 400) {
                return 'silent'
            }
                return 'info'
  
        }
    }))

    
    app.use(express.json())
    app.use(cors())
    
    app.use('/api/todo/', todo)

    return app
}

