import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger
} from '@nestjs/common';
import {
  PrismaClientInitializationError,
  PrismaClientKnownRequestError,
  PrismaClientRustPanicError,
  PrismaClientUnknownRequestError,
  PrismaClientValidationError
} from '@prisma/client/runtime/library';
import { Request, Response } from 'express';
import { JsonWebTokenError, NotBeforeError, TokenExpiredError } from '@nestjs/jwt';
import { Resend } from 'resend';
import { ResponseDTO, ServiceResponseDTO } from 'src/auth-jwt/models/response.dto';
import { HttpArgumentsHost } from '@nestjs/common/interfaces';

@Catch()
export class ExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(ExceptionsFilter.name);

  // NOTE - OK
  // REVIEW - Funçao catch()
  // * captura todas as exceçoes lançadas pela aplicaçao 
  // * permite uma tratativa centralizada
  // * inicia o timer
  // * captura o contexto de de execuçao (que contem os dados da requisiçao e da resposta)
  // * captura a resposta
  // * captura a requisiçao
  // * define o status generico da resposta
  // * define uma mensagem generica
  // * define um objeto para dados de resposta
  // * com base no tipo de erro/exceçao e definido os dados da resposta como mensagem e StatusCode

  catch(exception: any, host: ArgumentsHost) {
    const timeStart: number = Date.now()
    const context: HttpArgumentsHost = host.switchToHttp();
    const response: Response = context.getResponse<Response>();
    const request: Request = context.getRequest<Request>();

    let status: HttpStatus = HttpStatus.INTERNAL_SERVER_ERROR;
    let message: string = 'Internal Server Error';
    let responseData: ResponseDTO = {} as ResponseDTO

    // ---- HTTP Exceptions ----
    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();
      message = typeof exceptionResponse === 'string'
        ? exceptionResponse
        : (exceptionResponse as any).message
        ?? JSON.stringify(exceptionResponse);

      // ---- JWT Exceptions ----
    } else if (exception instanceof JsonWebTokenError) {
      status = HttpStatus.UNAUTHORIZED;
      message = exception.message || 'Invalid or expired token';
    
    } else if (exception instanceof TokenExpiredError) {
      status = HttpStatus.UNAUTHORIZED;
      message = exception.message || 'Expired token';
    
    } else if (exception instanceof NotBeforeError) {
      status = HttpStatus.UNAUTHORIZED;
      message = exception.message || `Invalid token before ${exception.date}`;

      // ---- Prisma Exceptions ----
    } else if (
      exception instanceof PrismaClientKnownRequestError ||
      exception instanceof PrismaClientUnknownRequestError ||
      exception instanceof PrismaClientValidationError ||
      exception instanceof PrismaClientInitializationError ||
      exception instanceof PrismaClientRustPanicError
    ) {
      status = HttpStatus.BAD_REQUEST;
      message = `Database error: ${exception.message.split('\n')[0]}`;

      // ---- Genéric Exceptions ----
    } else if (exception?.message) {
      message = exception.message;
    } 
    // ---- Response ----
    this.logger.error(`[${request.method}] ${request.url} ERROR - ${exception.name}`);
    this.logger.error(`
      -----------------------------------------------------------------
      -----------------------------------------------------------------
      ${exception.message}
      -----------------------------------------------------------------
      -----------------------------------------------------------------
    `) 
    responseData = {
      statusCode: status,
      timestamp: timeStart - Date.now(),
      message,
      error: exception.name,
    }
    response.status(status).json(responseData);
  }
}
