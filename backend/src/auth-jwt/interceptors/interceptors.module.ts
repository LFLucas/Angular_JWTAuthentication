import { Logger, Module, Provider } from '@nestjs/common';
import { APP_INTERCEPTOR } from '@nestjs/core';
import { LoggerInterceptor } from './logger/logger.interceptor';

const LoggerInterceptorCustomProvider: Provider = {
    provide: APP_INTERCEPTOR,
    useClass: LoggerInterceptor
}

@Module({
    providers: [
        LoggerInterceptorCustomProvider
    ]
})
export class InterceptorsModule { }
