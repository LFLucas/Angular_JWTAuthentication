import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthJwtModule } from '../auth-jwt/auth-jwt.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    AuthJwtModule,
    ConfigModule.forRoot({ isGlobal: true })
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
