import { Controller, Get, HttpStatus, Inject, Req, Res, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../../guards/auth/auth.guard';
import { VerifiedGuard } from '../../guards/verified/verified.guard';
import { ResponseDTO } from 'src/auth-jwt/models/response.dto';
import { Request, Response } from 'express';
import { DashboardService } from 'src/auth-jwt/services/dashboard/dashboard.service';

@UseGuards(AuthGuard, VerifiedGuard)
@Controller('dashboard')
export class DashboardController {

    @Inject(DashboardService) private readonly dashboardService: DashboardService
    // NOTE - OK
    // REVIEW - Rota /dashboard
    // * inicia o timer
    // * retorna a resposta para o cliente

    @Get('')
    async dashboard(@Res({passthrough: true}) response: Response, @Req() request: Request): Promise<ResponseDTO> {
        const timeStart = Date.now()
        const data = await this.dashboardService.dashboardData()
        return {
            ...data,
            timestamp: Date.now() - timeStart,
            statusCode: HttpStatus.ACCEPTED,
        }
    }
}
