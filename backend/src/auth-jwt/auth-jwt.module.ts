import { MiddlewareConsumer, Module, RequestMethod } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { ControllersModule } from './controllers/controllers.module';
import { ServicesModule } from './services/services.module';
import { GuardsModule } from './guards/guards.module';
import { FiltersModule } from './filters/filters.module';
import { InterceptorsModule } from './interceptors/interceptors.module';
import { PreflightMiddleware } from './middlewares/preflight/preflight.middleware';


@Module({
  imports: [
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET,
      signOptions: {
        expiresIn: '2h'
      }
    }),
    ControllersModule,
    ServicesModule,
    GuardsModule,
    FiltersModule,
    InterceptorsModule,
  ],
  providers: [],
  controllers: []
})
export class AuthJwtModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(PreflightMiddleware)
      .exclude({ path: 'auth/*path', method: RequestMethod.ALL })
      .forRoutes('*');
  }
}
