import { Module } from '@nestjs/common';
import { AuthGuard } from './auth/auth.guard';
import { VerifiedGuard } from './verified/verified.guard';
import { JwtModule, JwtSecretRequestType, JwtService } from '@nestjs/jwt';
import { PrismaService } from '../services/prisma/prisma.service';

@Module({
    providers: [
        AuthGuard, 
        VerifiedGuard, 
        JwtService,
        PrismaService
    ],
    exports: [
        AuthGuard, 
        VerifiedGuard
    ]
})
export class GuardsModule {}
