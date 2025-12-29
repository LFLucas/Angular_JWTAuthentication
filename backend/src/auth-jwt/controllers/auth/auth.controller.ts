import { Body, Controller, Get, HttpCode, HttpStatus, Inject, Post, Query, Req, Res, UseGuards } from '@nestjs/common';
import { ResponseDTO } from '../../models/response.dto';
import { UserLoginDTO, UserRegisterDTO } from '../../models/user.dto';
import { AuthService } from '../../services/auth/auth.service';
import { Response, Request } from 'express';
import { AuthGuard } from 'src/auth-jwt/guards/auth/auth.guard';
import { VerifiedGuard } from 'src/auth-jwt/guards/verified/verified.guard';

@Controller('auth')
export class AuthController {

    @Inject(AuthService) private readonly authService: AuthService

    // NOTE - OK
    // REVIEW - Rota /auth/login
    // * inicia o timer
    // * executa a funçao login do AuthService
    // * retorna a resposta para o cliente

    @Post('login')
    @HttpCode(HttpStatus.ACCEPTED)
    async login(@Body() body: UserLoginDTO, @Res({ passthrough: true }) response: Response): Promise<ResponseDTO> {
        const timeStart = Date.now()
        const data = await this.authService.login(body)
        response.cookie('Authorization', data.data.Authorization, {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
        })
        return {
            ...data,
            timestamp: Date.now() - timeStart,
            statusCode: HttpStatus.ACCEPTED,
        }
    }

    // NOTE - OK
    // REVIEW - Rota /auth/register
    // * inicia o timer
    // * executa a funçao register do AuthService
    // * retorna a resposta para o cliente

    @Post('register')
    @HttpCode(HttpStatus.CREATED)
    async register(@Body() body: UserRegisterDTO): Promise<ResponseDTO> {
        const timeStart = Date.now()
        const data = await this.authService.register(body)
        return {
            ...data,
            timestamp: Date.now() - timeStart,
            statusCode: HttpStatus.PROCESSING,
        }
    }

    // NOTE - OK
    // REVIEW -  Rota /auth/verify
    // * inicia o timer
    // * executa a funçao verify do AuthService
    // * retorna a resposta para o cliente

    @Get('verify')
    @HttpCode(HttpStatus.OK)
    async verify(@Query('token') authToken: string, @Res() response: Response): Promise<void> {
        const timeStart = Date.now()
        const data = await this.authService.verify(authToken)
        response.redirect(process.env.FRONTEND_URL! + `/auth-jwt/verified?verified=${true}`)
    }

    @Get('authorize')
    @HttpCode(HttpStatus.OK)
    @UseGuards(AuthGuard, VerifiedGuard)
    async authorize(@Req() request: Request): Promise<ResponseDTO> {
        const timeStart = Date.now()
        const data = await this.authService.authorize(request.cookies.Authorization)
        return {
            ...data,
            timestamp: Date.now() - timeStart,
            statusCode: HttpStatus.OK,
        }
    }

    @Post('logout')
    @HttpCode(HttpStatus.OK)
    async logout(@Req() request: Request, @Res({ passthrough: true }) response: Response) {
        const timeStart = Date.now()
        const data = this.authService.logout(request.cookies.Authorization)
        response.clearCookie('Authorization', {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
        })
        return {
            ...data,
            timestamp: Date.now() - timeStart,
            statusCode: HttpStatus.OK,
        }
    }
}
