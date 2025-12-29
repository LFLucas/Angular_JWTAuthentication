import { CallHandler, ExecutionContext, Injectable, Logger, NestInterceptor } from '@nestjs/common';
import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggerInterceptor implements NestInterceptor {

  private readonly logger: Logger = new Logger()

  // NOTE - OK
  // REVIEW - Funçao intercept()
  // * captura a requisiçao
  // * captura o nome do controller que recebe a requisiçao
  // * captura o metodo e a url
  // * retorna um observable que se bem sucedido, loga com uma mensagem de sucesso
  // * se houver, erro loga a mensagem de erro

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest()
    const controllerName = context.getClass().name
    const { method, url } = request
    return next.handle().pipe(
      tap({
        next: () => { this.logger.verbose(`[${method}] ${url} SUCCESS`, controllerName)/*log*/ },
        //error: (error) => { this.logger.error(`[${method}] ${url} FAIL ${error.message}`, controllerName)/*log*/ },
      })
    )
  }
}
