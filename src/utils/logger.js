import { createLogger, format, transports } from 'winston';
const { combine, timestamp, printf, errors } = format;

const logFormat = printf(({ level, message, timestamp, stack, ...metadata }) => {
    let msg = `${timestamp} [${level}]: ${message}`;
    if (stack) msg += `\n${stack}`;
    if (Object.keys(metadata).length) msg += `\n${JSON.stringify(metadata, null, 2)}`;
    return msg;
});

const logger = createLogger({
    level: 'info',
    format: combine(
        timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
        errors({ stack: true }),
        logFormat
    ),
    transports: [
        new transports.Console(),
        new transports.File({ filename: 'logs/combined.log' }),
        new transports.File({
            filename: 'logs/error.log',
            level: 'error',
            handleRejections: true,
            handleExceptions: true
        })
    ]
});

// For handling uncaught exceptions/rejections
process.on('unhandledRejection', (reason) => {
    logger.error(`Unhandled Rejection: ${reason.stack || reason}`);
});

process.on('uncaughtException', (error) => {
    logger.error(`Uncaught Exception: ${error.stack || error}`);
    process.exit(1);
});

export default logger;