import { Global, Module, Provider } from '@nestjs/common';
import { DashboardService } from './dashboard/dashboard.service';
import { AuthService } from './auth/auth.service';
import { PrismaService } from './prisma/prisma.service';
import { EmailSenderService } from './email-sender/email-sender.service';
import { Resend } from 'resend';
const ResendCustomProvider: Provider = {
  provide: 'Resend',
  useFactory: () => new Resend(process.env.RESEND_API_KEY)
}


@Global() 
@Module({
  providers: [
    DashboardService,
    AuthService,
    PrismaService,
    EmailSenderService,
    ResendCustomProvider
  ],
  exports: [
    DashboardService,
    AuthService,
    PrismaService,
    EmailSenderService,
    ResendCustomProvider.provide
  ]
})
export class ServicesModule { }
