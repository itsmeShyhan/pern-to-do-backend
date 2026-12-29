import pino from "pino";

export const logger = pino({
    level: "info",
    // transport: process.env.NODE_ENV === "development" || !process.env.NODE_ENV ?
    // {
    //      target: 'pino-http-print', // use the pino-http-print transport and its formatting output
    //     options: {
    //         destination: 1,
    //         all: true,
    //         translateTime: true
    //     }
    // } 
    // :
    // {
    //     target: 'pino-http-print', // use the pino-http-print transport and its formatting output
    //     options: {
    //         destination: 1,
    //         all: true,
    //         translateTime: true
    //     }
    // }
})