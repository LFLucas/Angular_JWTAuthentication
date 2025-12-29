import { CallHandler, ExecutionContext } from '@nestjs/common';
import { LoggerInterceptor } from './logger.interceptor';
import { of, throwError } from 'rxjs';

describe('LoggerInterceptor', () => {
  let interceptor: LoggerInterceptor
  let context: ExecutionContext
  let nextFn: CallHandler
  let loggerVerbose: jest.SpyInstance
  let loggerError: jest.SpyInstance

  beforeEach(() => {
    interceptor = new LoggerInterceptor()
    loggerVerbose = jest.spyOn(interceptor['logger'], 'verbose').mockImplementation(() => undefined);
    loggerError = jest.spyOn(interceptor['logger'], 'error').mockImplementation(() => undefined);
    context = {
      switchToHttp: () => ({ getRequest: () => ({}) }),
      getClass: () => ({}),
      getHandler: () => ({ name: 'testMethod' })

    } as any
  })

  it('should be defined', () => {
    expect(interceptor).toBeDefined();
  })

  it('should pass the request forward and log when success', (done) => {
    nextFn = { handle: jest.fn().mockReturnValue(of('Success')) }
    interceptor.intercept(context, nextFn).subscribe({
      next: (value) => {
        expect(value).toBe('Success')
        expect(interceptor['logger'].verbose).toHaveBeenCalled()
        expect(interceptor['logger'].error).not.toHaveBeenCalled()
        done()
      }
    })
  })
  
})