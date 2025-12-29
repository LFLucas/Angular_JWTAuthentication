import { Module, Provider } from '@nestjs/common';
import { PreflightMiddleware } from './preflight/preflight.middleware';

const PreflightMiddlewareCustomProvider: Provider = {
    provide: 'MIDDLEWARES_SERVICE', 
    useClass: PreflightMiddleware
}
@Module({
    imports: [],
    providers: [
        PreflightMiddlewareCustomProvider
    ],
})
export class MiddlewaresModule {}
