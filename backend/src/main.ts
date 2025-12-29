import { NestApplication, NestFactory } from '@nestjs/core';
import { AppModule } from './app/app.module';
import { HttpStatus, HttpException, ValidationPipe } from '@nestjs/common';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import * as cookieParser from 'cookie-parser';

async function bootstrap() {
  const app: NestApplication = await NestFactory.create(AppModule);
  
  app.use(helmet())
  app.getHttpAdapter().getInstance().set('trust proxy', 1)
  app.use(cookieParser(process.env.JWT_SECRET));
  app.enableCors({
    origin: ["http://localhost:4200"],
    methods: 'GET,POST,PUT,PATCH,DELETE',
    allowedHeaders: 'Content-Type, Accept, Authorization',
    credentials: true,
  })
  app.use(rateLimit({
    windowMs: 5 * 60 * 1000,
    max: 20,
    standardHeaders: true,
    legacyHeaders: false,
    message: 'Too many requests - Try again later',
    handler: (req, res, next, options) => {
      res.status(HttpStatus.TOO_MANY_REQUESTS).json({
        statusCode: HttpStatus.TOO_MANY_REQUESTS,
        message: 'Too many requests - Try again later',
        timestamp: Date.now().valueOf(),
        path: req.originalUrl,
        error: new HttpException('Too many requests', HttpStatus.TOO_MANY_REQUESTS)
      })
    },
  }))
  app.useGlobalPipes(new ValidationPipe({
    transform: true,
    whitelist: true,
    forbidNonWhitelisted: true,
    transformOptions: { enableImplicitConversion: true }
  }))

  // app.useGlobalFilters(new ExceptionsFilter())
  // app.useGlobalInterceptors(new LoggerInterceptor())

  await app.listen(process.env.SERVER_PORT ?? 3000);
}
bootstrap();
