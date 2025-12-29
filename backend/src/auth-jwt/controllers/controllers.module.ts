import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { AuthController } from './auth/auth.controller';
import { DashboardController } from './dashboard/dashboard.controller';
import { AuthService } from '../services/auth/auth.service';
import { PrismaService } from '../services/prisma/prisma.service';
import { DashboardService } from '../services/dashboard/dashboard.service';
import { EmailSenderService } from '../services/email-sender/email-sender.service';
import { PreflightMiddleware } from '../middlewares/preflight/preflight.middleware';

@Module({
  imports: [],
  controllers: [
    AuthController, 
    DashboardController
  ],
  providers: [
    AuthService, 
    PrismaService, 
    DashboardService, 
    EmailSenderService,
  ]
})
export class ControllersModule  {}
  
