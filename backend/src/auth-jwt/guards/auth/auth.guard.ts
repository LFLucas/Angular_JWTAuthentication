import { CanActivate, ExecutionContext, Inject, Injectable, InternalServerErrorException, UnauthorizedException } from '@nestjs/common';
import { JsonWebTokenError, JwtService, NotBeforeError, TokenExpiredError } from '@nestjs/jwt';
import { Request } from 'express';
import { TokenPayloadDTO } from 'src/auth-jwt/models/token-payload.dto';

@Injectable()
export class AuthGuard implements CanActivate {

  @Inject(JwtService) private readonly jwtService: JwtService

  // NOTE - OK
  // REVIEW - Funçao canActivate()
  // * captura a requisiçao
  // * captura o token de autenticaçao
  // * se nao houver token, lança um UnauthorizedException
  // * tenta:
  // * remover o 'Bearer ' do inicio do token
  // * extrai do token o payload referente aos dados do usuario
  // * adiciona o payload a requisiçao
  // * passa a requisiçao adiante
  // * se houver erro: 
  // * verifica o tipo de erro e lança um erro adequado a cada tipo

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request: Request = context.switchToHttp().getRequest();
    const authHeader: string | undefined = request.cookies.Authorization;
    if (!authHeader) {
      throw new UnauthorizedException('Token required');
    }
    const token: string = authHeader.replace('Bearer ', '').trim();
    const payload = await this.jwtService.verifyAsync(token, {
      secret: process.env.JWT_SECRET,
    })
    if (payload.type !== "application_access") {
      throw new UnauthorizedException('Unexpected token');
    }
    request['user'] = payload;
    return true;
  }
}
