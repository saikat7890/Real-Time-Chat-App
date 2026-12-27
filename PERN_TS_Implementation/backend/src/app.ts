import express, { Express } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import { pinoHttp } from 'pino-http';
import { env } from './config/env';
import { logger } from './config/logger';
import { prisma } from './config/prisma';
import { authRouter } from './modules/auth/auth.route';
import { errorHandler } from './middleware/errorHandler';
import { notFound } from './middleware/notFound';

export function createApp(): Express {
    const app = express();

    //  Removes the X-Powered-By: Express header, which avoids advertising Express as your server framework.
    app.disable('x-powered-by');

    app.use(pinoHttp({ 
        logger,
        serializers: {
            req: (req) => ({
                method: req.method,
                url: req.url,
            }),
            res: (res) => ({
                statusCode: res.statusCode,
            }),
        }
     }));
    app.use(helmet());
    app.use(
        cors({
            origin: env.CLIENT_URL,
            credentials: true,  // allow the browser to send/receive cookies
        })
    )
    app.use(cookieParser());
    app.use(express.json({ limit: '1mb' }));

    //Health Check
    app.get('/health', async (req, res) => {
        await prisma.$queryRaw`SELECT 1`;
        res.send({ status: 'OK' });
    });

    // Feature routers will be mounted here:
    app.use('/api/auth', authRouter);

    app.use(notFound);
    app.use(errorHandler); // must be last

    return app;
}